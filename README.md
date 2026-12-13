# B A A Q 퀴즈

그림 카드를 보고 이름을 맞히는 어린이용 비공식 팬 퀴즈입니다. 포켓몬, 캐치! 티니핑, 애니 친구들 세 가지를 고를 수 있고, 누른 이름은 정답 여부에 관계없이 읽어 줍니다.

- GitHub Pages: [B A A Q 퀴즈](https://baa-q.github.io/baaq-quiz/)
- 로컬 실행: 먼저 `unzip illustrations.zip`으로 카드 그림을 풀고, 이 폴더에서 `python3 -m http.server 8000` 실행 후 `http://localhost:8000/` 접속
- `data.js`, `pings.js`, `princesses.js`, `cartoons.js`에 카드 목록이 있고, 카드 그림은 `illustrations.zip`에 들어 있습니다. 배포할 때 같은 `art/` 경로로 풀립니다. 재생 음성은 `*-voice.js` 또는 `voice.js`에 포함됩니다.
- 팬 제작 프로젝트로, 캐릭터와 그림의 권리는 각각의 권리자에게 있습니다. 그림 출처는 게임 하단에 표시합니다.
