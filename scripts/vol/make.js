// Refait les images du mini-jeu « Le vol de Cervelle » (assets/vol/) à partir de
// decors.html. Demande Playwright (déjà là dans une session Claude) :
//   node scripts/vol/make.js
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("file://" + path.join(__dirname, "decors.html"));
  const images = await page.evaluate(() => exportAll());
  const out = path.join(__dirname, "..", "..", "assets", "vol");
  fs.mkdirSync(out, { recursive: true });
  for (const [name, data] of Object.entries(images)) fs.writeFileSync(path.join(out, `${name}.webp`), Buffer.from(data, "base64"));
  await browser.close();
  console.log(`${Object.keys(images).length} images`);
})();
