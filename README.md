# 붉은 협곡

`index.html` 을 크롬이나 엣지에서 열면 바로 실행됩니다. three.js 와 글꼴은 CDN 에서 받으므로 인터넷 연결이 필요합니다.

- `src/` : 소스. 번호순으로 이어 붙여 `index.html` 하나가 됩니다.
- `node build.mjs` : 소스를 고친 뒤 다시 묶는 명령입니다.
- `assets/gfx.js` : 바위·지면·하늘 사진(base64). Poly Haven 의 CC0 자료입니다.
  cliff_side, marble_cliff_01, dry_ground_rocks, sandy_gravel_02, kloofendal_48d_partly_cloudy_puresky, wasteland_clouds_puresky
- `audio/` : 기존 `canyon` 에서 가져온 효과음입니다. 기총, 경고음, 음악은 코드로 합성합니다.
- `src/05-i18n.js` : 한국어·영어·일본어·중국어 번역표. 코드에 적힌 한국어 문장이 열쇠이므로, 화면 문장을 고치면 여기도 같이 고칩니다. 주소 끝에 `?lang=en` 을 붙이면 그 언어로 열립니다.
- 휴대폰에서는 `src/72-touch.js` 의 조이스틱과 버튼이 나옵니다. PC 에서 보려면 주소 끝에 `?touch` 를 붙입니다.
- 기체 모델은 기존 `canyon` 의 것을 옮겨 썼습니다.
