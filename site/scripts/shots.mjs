import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const URL = process.env.URL ?? "http://localhost:5173/";
const LARGURAS = [320, 360, 375, 390, 414, 430, 768, 1024, 1440, 1920];
await mkdir("screenshots", { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
const erros = [];
page.on("console", (m) => m.type() === "error" && erros.push(m.text()));
page.on("pageerror", (e) => erros.push(String(e)));

const resultado = [];
for (const w of LARGURAS) {
  await page.setViewportSize({ width: w, height: w >= 1024 ? 900 : 844 });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const info = await page.evaluate(() => {
    const de = document.documentElement;
    const fora = [...document.querySelectorAll("body *")]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.right > de.clientWidth + 1 || r.left < -1);
      })
      .slice(0, 5)
      .map((el) => `${el.tagName}[${el.className?.toString().slice(0, 60)}]`);
    return { scrollW: de.scrollWidth, clientW: de.clientWidth, fora };
  });
  resultado.push({ largura: w, ...info });
  if ([320, 390, 768, 1440].includes(w)) {
    await page.screenshot({ path: `screenshots/${w}.jpg`, type: "jpeg", quality: 82, fullPage: w < 1024 });
  }
}
console.log(JSON.stringify(resultado, null, 1));
console.log("erros de console:", [...new Set(erros)].slice(0, 6));
await browser.close();

