// 앱 설치(홈 화면 추가)와 공유 기능을 위해 필요한 최소한의 서비스 워커예요.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
