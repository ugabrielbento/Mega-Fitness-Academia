// Baixa woff2 do Google Fonts (subset latin) para src/assets/fonts e gera fonts.css.
import { writeFile, mkdir } from "node:fs/promises";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Safari/537.36";
const url = "https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,300;0,600;1,800&family=Inter:wght@400;500;600;700&display=swap";

const css = await (await fetch(url, { headers: { "User-Agent": UA } })).text();
const blocks = css.split("/*").slice(1);
await mkdir("site/src/assets/fonts", { recursive: true });

const out = [];
for (const raw of blocks) {
  const subset = raw.slice(0, raw.indexOf("*/")).trim();
  if (subset !== "latin") continue;
  const family = /font-family: '([^']+)'/.exec(raw)?.[1];
  const weight = /font-weight: (\d+)/.exec(raw)?.[1];
  const style = /font-style: (\w+)/.exec(raw)?.[1];
  const src = /url\((https:[^)]+\.woff2)\)/.exec(raw)?.[1];
  if (!family || !src) continue;
  const slug = `${family.toLowerCase().replace(/ /g, "-")}-${weight}${style === "italic" ? "-italic" : ""}-${subset}`;
  const file = `${slug}.woff2`;
  await writeFile(`site/src/assets/fonts/${file}`, Buffer.from(await (await fetch(src)).arrayBuffer()));
  const unicode = /unicode-range: ([^;]+);/.exec(raw)?.[1].trim();
  out.push(`@font-face{font-family:'${family}';font-style:${style};font-weight:${weight};font-display:swap;src:url('./assets/fonts/${file}') format('woff2');unicode-range:${unicode}}`);
}
await writeFile("site/src/fonts.css", out.join("\n") + "\n");
console.log("fontes:", out.length);

