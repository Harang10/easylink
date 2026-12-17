// 메시지 중계: Piping Server (ppng.io, 무료, 가입 불필요). 코드가 곧 비밀 주소예요.
// 노트북이 GET으로 기다리고 있으면, 폰이 같은 주소로 POST한 내용이 그대로 전달돼요.
const RELAY = 'https://ppng.io';

function newCode() {
  const a = new Uint8Array(16);
  crypto.getRandomValues(a);
  return 'lo-' + Array.from(a, b => (b % 36).toString(36)).join('');
}

function isValidCode(c) { return /^lo-[a-z0-9]{16}$/.test(c || ''); }

// 카톡 공유 글처럼 링크 외 글자가 섞여 있어도 첫 번째 링크를 찾아요.
function extractUrl(text) {
  if (!text) return null;
  const m = String(text).match(/https?:\/\/[^\s<>"']+/i);
  if (m) return m[0];
  const t = String(text).trim();
  if (/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(t)) return 'https://' + t;
  return null;
}
