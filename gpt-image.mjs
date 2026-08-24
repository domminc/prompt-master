// 사용법: node --env-file=.env gpt-image.mjs "그림 설명" [파일이름.png] [low|medium|high]
// 실행할 때마다 OpenAI API 요금이 청구됩니다.
import { writeFile } from 'node:fs/promises';
const [prompt, out = 'gpt-image.png', quality = 'low'] = process.argv.slice(2);
const key = process.env.OPENAI_API_KEY;
if (!key) { console.error('.env 파일에 OPENAI_API_KEY를 먼저 저장해 주세요.'); process.exit(1); }
if (!prompt) { console.error('그림 설명을 입력해 주세요.'); process.exit(1); }
const res = await fetch('https://api.openai.com/v1/images/generations', {
  method: 'POST',
  headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ model: 'gpt-image-2.6-flare', prompt, quality, size: '1024x1024' }),
});
const body = await res.json();
if (!res.ok) { console.error(`실패 (${res.status}): ${body.error?.message ?? '알 수 없는 오류'}`); process.exit(1); }
await writeFile(out, Buffer.from(body.data[0].b64_json, 'base64'));
console.log(`저장: ${out}`, body.usage);
