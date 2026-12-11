# Mega Fitness Academia

Landing page de matrícula da Mega Fitness Academia (Crateús — CE): hero cinematográfico,
três planos com envio direto ao WhatsApp e localização com Google Maps.

**No ar:** https://ugabrielbento.github.io/Mega-Fitness-Academia/

- **Site:** React + Vite + TypeScript + Tailwind CSS + Motion (Framer Motion) + Lucide.
  Código em [`site/`](site).
- **Design:** protótipo desktop/mobile, fundamentos e estados de interação documentados em
  [`design/SPEC.md`](design/SPEC.md) (assets gerados por `design/prep_assets.py` e `design/crop.py`).

## Rodar o site

```powershell
cd site
npm install
npm run dev        # http://localhost:5173
npm run build      # gera dist/
npm run preview    # serve dist/ em http://localhost:4173
```

Utilitários (opcionais): `npm run images` (regenera WebP/favicons com `uv`) e
`npm run fonts` (rebaixa as fontes do Google para `src/assets/fonts`).

## Estrutura

```
site/
  index.html            meta tags, Open Graph, JSON-LD (ExerciseGym)
  src/data.ts           planos, mensagens de WhatsApp, endereço, link do Maps
  src/App.tsx           hero + composição da página
  src/components/       Header, Plans, Contato, Footer, Reveal, WhatsAppButton
  src/assets/           hero WebP, logo, fontes woff2
  public/               favicon, og.jpg, robots.txt, sitemap.xml
  screenshots/          capturas 320 / 390 / 768 / 1440
  scripts/              geração de imagens, fontes e capturas (Playwright)
```

## Conteúdo

Preços, textos dos planos e mensagens do WhatsApp vivem em `site/src/data.ts` — mudar ali
atualiza cartões e links juntos. O número é `5588992119915` e cada plano tem sua mensagem
pré-preenchida (`encodeURIComponent`).

## Publicar

O deploy é automático: todo push em `main` roda `.github/workflows/pages.yml` (build em
`site/` + publicação no GitHub Pages). O site fica em
`https://ugabrielbento.github.io/Mega-Fitness-Academia/`.

Para outra hospedagem, rode `cd site && npm run build` e publique `site/dist/` — os
caminhos são relativos, então funciona em subpasta.

Se usar um domínio próprio, troque a URL `https://ugabrielbento.github.io/Mega-Fitness-Academia/`
em `site/index.html` (canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD),
`site/public/robots.txt` e `site/public/sitemap.xml`. A `og:image` precisa ser absoluta.

## Qualidade medida (local, build de produção)

| Auditoria | Desktop | Mobile |
|---|---|---|
| Performance | 100 | 88 |
| Acessibilidade | 100 | 100 |
| Boas práticas | 100 | 100 |
| SEO | 100 | 100 |

LCP 1,7 s · CLS 0 · TBT 460 ms (mobile, CPU 4× mais lenta). Rodado com Lighthouse local —
sem CDN, então números reais variam com a hospedagem.

## Pendências

- **Endereço confirmado** (Av. Dr. Edilberto Frota, 1428 — Fátima II, Crateús/CE): está no ar
  e no Schema.org; qualquer mudança futura sai de `site/src/data.ts` e `site/index.html`.
- O protótipo do Pencil (`design/mega-fitness.fig`) precisa ser salvo uma vez no app: a
  permissão de escrita para esse caminho já está registrada, mas o app em execução não
  recarregou a lista.
- As fotos dos atletas são ilustrativas (recorte do pôster aprovado) e estão identificadas
  como tal na página.
