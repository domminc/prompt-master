import puppeteer from 'puppeteer';
const b = await puppeteer.launch();
const p = await b.newPage();
await p.setViewport({ width: 1080, height: 1350 });
await p.setContent('<body style="margin:0;display:grid;place-items:center;height:100vh;background:#fff;font:700 160px sans-serif">테스트</body>');
await p.screenshot({ path: 'puppeteer-test.png' });
console.log(puppeteer.executablePath(), await b.version());
await b.close();
