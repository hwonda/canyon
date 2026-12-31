-- 붉은 협곡 순위표. Supabase 의 SQL Editor 에 전부 붙여 넣고 Run 을 한 번 누른다. 다시 실행해도 기록은 지워지지 않는다.
-- 테이블은 밖에서 볼 수 없는 private 스키마에 두고, 게임은 아래 세 함수만 부를 수 있다.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.canyon_runs (
  id uuid primary key default gen_random_uuid(),
  mode text not null,
  diff text not null check (diff in ('easy', 'normal', 'hard')),
  started timestamptz not null default clock_timestamp(),
  used boolean not null default false
);
alter table private.canyon_runs drop constraint if exists canyon_runs_mode_check; -- 예전 표에는 스테이지가 없었다
alter table private.canyon_runs add constraint canyon_runs_mode_check check (mode ~ '^(strike[1-4]?|survive|race)$');
create index if not exists canyon_runs_started on private.canyon_runs (started);

-- board: strike1 ~ strike4(작전의 스테이지), survive 는 난이도를 합친 순위(strike 는 스테이지로 나누기 전의 기록), 레이스는 race_easy, race_normal, race_hard 로 나눈다
-- value: 점수(높을수록 좋다). 레이스는 1/1000 초 단위 기록(낮을수록 좋다)
create table if not exists private.canyon_scores (
  board text not null,
  player uuid not null,
  name text not null,
  country text not null,
  diff text not null,
  value integer not null,
  sort integer not null, -- 작은 쪽이 위
  at timestamptz not null default clock_timestamp(),
  primary key (board, player)
);
create index if not exists canyon_scores_rank on private.canyon_scores (board, sort, at);
alter table private.canyon_runs enable row level security;
alter table private.canyon_scores enable row level security;

-- 판 시작: 끝났을 때 실제로 지난 시간을 재기 위한 번호를 준다
create or replace function public.canyon_start(p_mode text, p_diff text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  if p_mode is null or p_diff is null or p_mode !~ '^(strike[1-4]?|survive|race)$' or p_diff not in ('easy', 'normal', 'hard') then raise exception 'bad mode'; end if;
  delete from private.canyon_runs where started < clock_timestamp() - interval '6 hours';
  if (select count(*) from private.canyon_runs where started > clock_timestamp() - interval '1 minute') > 1000 then raise exception 'busy'; end if;
  insert into private.canyon_runs (mode, diff) values (p_mode, p_diff) returning id into v_id;
  return v_id;
end $$;

-- 점수 등록: p_player 는 기기마다 만든 임의 번호로, 밖으로 돌려주지 않는다. p_secs 는 게임이 잰 비행 시간
create or replace function public.canyon_submit(p_run uuid, p_player uuid, p_name text, p_country text, p_value integer, p_secs numeric) returns json
language plpgsql security definer set search_path = '' as $$
declare r private.canyon_runs; v_board text; v_sort integer; v_mult numeric; v_name text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g')); v_mine private.canyon_scores; v_rank bigint;
begin
  if char_length(v_name) not between 1 and 10 or v_name ~ '[[:cntrl:]<>]' or v_name ~ U&'[\200B-\200F\202A-\202E\2060-\2069\FEFF]' then raise exception 'bad name'; end if;
  if p_country is null or p_country !~ '^[A-Z]{2}$' then raise exception 'bad country'; end if;
  if p_player is null or p_value is null or p_secs is null or p_value <= 0 or p_secs <= 0 then raise exception 'bad score'; end if;
  update private.canyon_runs set used = true where id = p_run and not used returning * into r; -- 한 판은 한 번만
  if r.id is null then raise exception 'bad run'; end if;
  if extract(epoch from clock_timestamp() - r.started) + 3 < p_secs then raise exception 'too fast'; end if;
  if r.mode = 'race' then
    if p_value < 30000 or p_value > 3600000 or p_value < p_secs * 1000 - 50 then raise exception 'bad score'; end if;
    v_board := 'race_' || r.diff; v_sort := p_value;
  else
    v_mult := case r.diff when 'easy' then 0.2 when 'normal' then 1 else 5 end;
    if p_value % 10 <> 0 or p_value > v_mult * (12000 + 3000 * p_secs) or (r.mode = 'strike' and p_secs < 120) or (r.mode ~ '^strike[1-4]$' and p_secs < 20) then raise exception 'bad score'; end if;
    v_board := r.mode; v_sort := -p_value;
  end if;
  insert into private.canyon_scores as s (board, player, name, country, diff, value, sort) values (v_board, p_player, v_name, p_country, r.diff, p_value, v_sort)
    on conflict (board, player) do update set value = excluded.value, sort = excluded.sort, diff = excluded.diff, at = excluded.at where excluded.sort < s.sort;
  update private.canyon_scores set name = v_name, country = p_country where player = p_player and (name, country) is distinct from (v_name, p_country);
  select * into v_mine from private.canyon_scores where board = v_board and player = p_player;
  select count(*) + 1 into v_rank from private.canyon_scores s where s.board = v_board and (s.sort, s.at) < (v_mine.sort, v_mine.at);
  return json_build_object('rank', v_rank, 'value', v_mine.value, 'best', v_mine.value = p_value);
end $$;

-- 순위 읽기: 최대 100위
create or replace function public.canyon_top(p_board text, p_limit integer default 5, p_player uuid default null)
returns table (rank bigint, name text, country text, diff text, value integer, me boolean)
language sql stable security definer set search_path = '' as $$
  select row_number() over (order by s.sort, s.at), s.name, s.country, s.diff, s.value, coalesce(s.player = p_player, false)
  from private.canyon_scores s where s.board = p_board order by s.sort, s.at limit least(greatest(coalesce(p_limit, 5), 1), 100)
$$;

revoke execute on function public.canyon_start(text, text), public.canyon_submit(uuid, uuid, text, text, integer, numeric), public.canyon_top(text, integer, uuid) from public, authenticated;
grant execute on function public.canyon_start(text, text), public.canyon_submit(uuid, uuid, text, text, integer, numeric), public.canyon_top(text, integer, uuid) to anon;
select 'OK' as canyon;
