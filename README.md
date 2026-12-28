# 붉은 협곡

`index.html` 을 크롬이나 엣지에서 열면 바로 실행됩니다. 글꼴은 CDN 에서 받으므로 인터넷 연결이 필요합니다.

- `src/` : 소스. 번호순으로 이어 붙여 three.js 와 함께 `game.js` 하나로 압축합니다.
- `npm install` 뒤 `node build.mjs` : 소스를 고친 뒤 `game.js` 와 `index.html` 을 다시 만드는 명령입니다. `node build.mjs --dev` 는 압축하지 않은 `dev.html` 을 만듭니다.
- `assets/img/` : 바위·지면·하늘 사진(WebP). `small/` 은 휴대폰용입니다. `assets/gfx.js` 는 같은 사진의 원본 묶음(base64)으로, 파일을 더블클릭해서 열 때 씁니다. 사진을 바꾸면 `python tools/images.py` 로 다시 풀어냅니다. Poly Haven 의 CC0 자료입니다.
  cliff_side, marble_cliff_01, dry_ground_rocks, sandy_gravel_02, kloofendal_48d_partly_cloudy_puresky, wasteland_clouds_puresky
- `audio/` : 기존 `canyon` 에서 가져온 효과음입니다. 기총, 경고음, 음악은 코드로 합성합니다.
- `src/lang/` : 번역. 소스에 적힌 한국어 문장이 열쇠이고 언어마다 파일이 하나씩 있습니다. 한국어 문장을 고치거나 더하면 모든 파일에 반영해야 하며, 빠진 문장이 있으면 빌드가 멈추고 알려 줍니다. 주소 끝에 `?lang=zh-TW` 처럼 붙이면 그 언어로 열립니다.
- `src/63-perf.js` : 화질 단계(최저·낮음·중간·높음)와 자동 조절. 단계별 수치는 `LEVELS` 에 있습니다.
- `src/77-rank.js` : 순위표. Supabase 의 함수만 부르며, 연결이 안 되면 순위 없이 게임이 그대로 됩니다. 테이블과 함수는 `supabase/setup.sql` 에 있습니다.
- `assets/img/flags.webp` : 국기 그림. [flag-icons](https://github.com/lipis/flag-icons) (MIT) 를 한 장으로 모은 것이며, 순서는 `src/77-rank.js` 의 `LANDS` 와 같습니다.
- 휴대폰에서는 `src/72-touch.js` 의 조이스틱과 버튼이 나옵니다. PC 에서 보려면 주소 끝에 `?touch` 를 붙입니다.
- 기체 모델은 기존 `canyon` 의 것을 옮겨 썼습니다.
