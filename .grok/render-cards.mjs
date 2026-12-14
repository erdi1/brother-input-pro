import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "node:fs";

const font = (weight) =>
  readFileSync(
    `/workspace/node_modules/@fontsource/manrope/files/manrope-latin-${weight}-normal.woff2`,
  ).toString("base64");

const faces = [500, 600, 700]
  .map(
    (weight) => `
    @font-face {
      font-family: Manrope;
      src: url("data:font/woff2;base64,${font(weight)}") format("woff2");
      font-weight: ${weight};
      font-style: normal;
    }`,
  )
  .join("\n");

const machines = `
<svg class="machines" viewBox="0 0 860 150" fill="none" aria-hidden="true">
  <g stroke="#e6e8ed" stroke-width="2.2" stroke-linejoin="round">
    <path d="M78 46 V34 H198 V46"/>
    <rect x="58" y="46" width="160" height="62" rx="6"/>
    <rect x="178" y="58" width="22" height="36" rx="2" stroke="#9bb0c7"/>
    <rect x="184" y="64" width="10" height="10" fill="#9bb0c7" stroke="none"/>
    <rect x="184" y="78" width="10" height="10" fill="#9bb0c7" stroke="none" opacity="0.55"/>
    <rect x="86" y="100" width="104" height="28" rx="3" fill="#9bb0c7" stroke="none"/>
  </g>
  <g stroke="#e6e8ed" stroke-width="2.2" transform="translate(300 8)">
    <rect x="40" y="28" width="180" height="78" rx="6"/>
    <path d="M58 28 V18 H202 V28"/>
    <rect x="70" y="48" width="120" height="36" rx="2" stroke="#9bb0c7"/>
    <path d="M86 66 H174" stroke="#9bb0c7"/>
  </g>
  <g stroke="#e6e8ed" stroke-width="2.2" transform="translate(560 0)">
    <rect x="48" y="36" width="150" height="72" rx="6"/>
    <path d="M66 36 V26 H180 V36"/>
    <rect x="66" y="52" width="46" height="28" rx="2" stroke="#9bb0c7"/>
    <path d="M124 66 H176" stroke="#9bb0c7"/>
    <path d="M124 76 H160" stroke="#9bb0c7"/>
    <rect x="78" y="100" width="90" height="26" rx="3" fill="#9bb0c7" stroke="none"/>
  </g>
</svg>`;

const og = `<!doctype html>
<html>
<head>
<meta charset="utf-8"/>
<style>
${faces}
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; background: #0c0d10; }
body {
  font-family: Manrope, sans-serif;
  color: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
.glow {
  position: absolute;
  left: 50%;
  top: 46%;
  width: 720px;
  height: 360px;
  transform: translate(-50%, -50%);
  background: radial-gradient(ellipse at center, rgba(155,176,199,0.16), rgba(12,13,16,0) 68%);
}
.frame {
  position: absolute;
  inset: 28px;
  border: 1px solid #2c313b;
  border-radius: 22px;
}
.lockup {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 860px;
}
.eyebrow {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.42em;
  color: #9bb0c7;
  margin-bottom: 22px;
}
.title {
  font-size: 92px;
  font-weight: 700;
  letter-spacing: -0.045em;
  line-height: 0.88;
  text-align: center;
}
.title span { display: block; }
.rule {
  width: 72px;
  height: 1px;
  background: #9bb0c7;
  margin: 26px 0 18px;
}
.cats {
  font-size: 18px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #a0a7b4;
  margin-bottom: 28px;
}
.machines { width: 760px; height: 132px; }
</style>
</head>
<body>
  <div class="glow"></div>
  <div class="frame"></div>
  <div class="lockup">
    <p class="eyebrow">PROMOTOR</p>
    <h1 class="title"><span>INPUT</span><span>BROTHER</span></h1>
    <div class="rule"></div>
    <p class="cats">Ink tank · Scanner · Laser</p>
    ${machines}
  </div>
</body>
</html>`;

const bannerArt = `
<svg class="art" viewBox="0 0 460 200" fill="none" aria-hidden="true">
  <path d="M150 34 V18 H310 V34" stroke="#e6e8ed" stroke-width="2.4"/>
  <rect x="118" y="34" width="224" height="92" rx="8" stroke="#e6e8ed" stroke-width="2.4"/>
  <rect x="292" y="50" width="28" height="52" rx="3" stroke="#9bb0c7" stroke-width="2"/>
  <rect x="299" y="58" width="14" height="14" fill="#9bb0c7"/>
  <rect x="299" y="78" width="14" height="14" fill="#9bb0c7" opacity="0.5"/>
  <rect x="154" y="112" width="140" height="42" rx="4" fill="#9bb0c7"/>
  <rect x="168" y="6" width="124" height="30" rx="2" stroke="#9bb0c7" stroke-width="2"/>
  <path d="M184 16 H276 M184 26 H248" stroke="#9bb0c7" stroke-width="1.6"/>
</svg>`;

const banner = `<!doctype html>
<html>
<head>
<meta charset="utf-8"/>
<style>
${faces}
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 1200px; height: 264px; overflow: hidden; background: #0c0d10; }
body { font-family: Manrope, sans-serif; color: #f3f4f6; position: relative; }
.glow {
  position: absolute;
  right: 40px;
  top: -40px;
  width: 520px;
  height: 280px;
  background: radial-gradient(ellipse at center, rgba(155,176,199,0.18), rgba(12,13,16,0) 70%);
}
.copy {
  position: absolute;
  left: 72px;
  top: 16px;
  width: 520px;
}
.eyebrow {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.38em;
  color: #9bb0c7;
  margin-bottom: 10px;
}
.title {
  font-size: 52px;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 0.95;
}
.tag {
  margin-top: 12px;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #a0a7b4;
}
.art {
  position: absolute;
  left: 690px;
  top: 18px;
  width: 460px;
  height: 200px;
}
</style>
</head>
<body>
  <div class="glow"></div>
  <div class="copy">
    <p class="eyebrow">PROMOTOR</p>
    <h1 class="title">INPUT BROTHER</h1>
    <p class="tag">Ink tank · Scanner · Laser</p>
  </div>
  ${bannerArt}
</body>
</html>`;

writeFileSync("/workspace/.grok/card-og.html", og);
writeFileSync("/workspace/.grok/card-banner.html", banner);

const browser = await chromium.launch({ args: ["--no-sandbox"] });
const page = await browser.newPage({ deviceScaleFactor: 1 });
await page.setViewportSize({ width: 1200, height: 630 });
await page.goto("file:///workspace/.grok/card-og.html", { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "/workspace/.grok/og-raw.png", type: "png" });
await page.setViewportSize({ width: 1200, height: 264 });
await page.goto("file:///workspace/.grok/card-banner.html", { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "/workspace/.grok/banner-raw.png", type: "png" });
await browser.close();
console.log("screenshots written");
