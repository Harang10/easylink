# 링크 오픈

폰에서 받은 링크(카톡 등)를 학교 노트북에서 여는 사이트예요.

1. 노트북에서 `index.html`을 열면 QR이 떠요.
2. 폰으로 QR을 찍으면 연결돼요 (폰이 기억해요).
3. 폰에서 링크를 붙여넣고 보내기, 또는 안드로이드에서 앱 설치 후 공유 버튼 → 링크 오픈.

서버 없이 정적 파일만으로 동작하고, 메시지 중계는 [Piping Server](https://ppng.io) (ppng.io)를 써요.
GitHub Pages 같은 HTTPS 정적 호스팅에 올리면 돼요.
QR 생성: qrcode-generator (MIT, Kazuhiko Arase).
