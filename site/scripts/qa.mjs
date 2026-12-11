import { chromium } from "playwright";

const URL = "http://localhost:4173/";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
const erros = [];
p.on("console", (m) => m.type() === "error" && erros.push(m.text()));
p.on("pageerror", (e) => erros.push(String(e)));
await p.goto(URL, { waitUntil: "networkidle" });

const links = await p.evaluate(() =>
  [...document.querySelectorAll("a[href]")].map((a) => ({
    texto: (a.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 46),
    href: a.getAttribute("href"),
    alvo: a.getAttribute("target"),
  })),
);
console.log(JSON.stringify(links, null, 1));

// menu mobile
await p.getByRole("button", { name: "Abrir menu" }).click();
await p.waitForTimeout(300);
const menuAberto = await p.getByRole("link", { name: "Contato" }).last().isVisible();
const fechouComEsc = await p.keyboard.press("Escape").then(async () => {
  await p.waitForTimeout(250);
  return (await p.locator("#menu-mobile").count()) === 0;
});
console.log("menu abre:", menuAberto, "| fecha com Esc:", fechouComEsc);

const h1 = await p.locator("h1").textContent();
const precos = await p.evaluate(() =>
  [...document.querySelectorAll("main a[href*='wa.me']")].map((a) => (a.textContent ?? "").replace(/\s+/g, " ").trim()),
);
console.log("h1:", h1, "| cartões:", precos.length);
console.log("textos:", precos);
console.log("erros:", [...new Set(erros)]);
await b.close();
