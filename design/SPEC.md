# Mega Fitness Academia — especificação do design

Fonte da verdade visual: `mega-fitness.fig` (OpenPencil) + referências em `../` (poster
desktop/mobile aprovados e `logo.png`). Este arquivo existe para a implementação em
React/Vite bater 1:1 com o protótipo.

## Telas no arquivo

| Frame | Tamanho | Papel |
|---|---|---|
| `Home — Desktop` | 1440×900 | tela única em 100dvh: header, hero, planos, barra de utilidades |
| `Home — Mobile` | 390×1168 | scroll: header, hero, 3 cartões lado a lado, CTA, localização, rodapé |
| `Home — Mobile 320` | 320×1096 | refluído: cartões empilhados em linha (sem rolagem horizontal) |
| `Fundamentos` | 1440×430 | cores, tipografia, raios, grid |
| `Estados de interação` | 1440×664 | botões, hover/foco/pressionado, card, menu mobile, motion |

## Cores (variáveis `MF`)

`Preto #080808` · `Preto2 #101010` · `Grafite #1C1C1C` · `Metal #353535` ·
`Branco #FFFFFF` · `Branco2 #E5E5E5` · `Laranja #FF7900` · `Linha #242424` ·
`Texto2 #A8A8A8`. Laranja só em destaque: plano semestral, CTA, foco e microinterações.

## Tipografia

- Display: **Barlow Condensed 800 itálico**, caixa alta, tracking -0.02em.
  Desktop 116/100; mobile 56/50; 320: 46/42.
- "ACADEMIA": Barlow Condensed 300 itálico, tracking largo (42 px @1440, 13 @390, 11 @320).
- Títulos de seção: Barlow Condensed 600 itálico (22 / 19).
- Texto: **Inter** 400/500/600; corpo 19/28 (desktop), 15/22 (390), 13.5/20 (320).
- Rótulos: Inter 700, 9–9.5 px, caixa alta, tracking +0.1em.

## Composição

- Desktop: conteúdo à esquerda (x 112, cards até 780), atletas à direita a partir de
  x≈703 com fade alfa na borda esquerda; barra de utilidades 110 px no rodapé da tela.
- Cards 212×196 (destaque 208), raio 14, borda #262626 (destaque 1.5 px #FF7900 +
  selo "MAIS VANTAJOSO" e glow controlado).
- Mobile 390: cartões 111×140 lado a lado; abaixo, linha única de economia.
- Mobile 320: cartões em linha horizontal (288×78, destaque 84).
- Barra/CTA primário: gradiente #FF8A1F→#EE6C00, texto #080808 (contraste 7,6:1).

## Conteúdo

- Planos: mensal 70, semestral 60 (economize R$ 60 em 6 meses), trimestral 65
  (economize R$ 15 em 3 meses). Sem taxas, multas ou benefícios inventados.
- WhatsApp (88) 99211-9915 → `https://wa.me/5588992119915`, mensagens por plano.
- Endereço: Avenida Adalberto Frota, 1428 — Crateús/CE (confirmar antes de publicar).
- Maps: `https://www.google.com/maps/search/?api=1&query=Avenida+Adalberto+Frota+1428+Crateus+CE`.
- Nota discreta "Imagens ilustrativas" em cada tela.

## Estados e movimento

Documentados no frame `Estados de interação`: hover/pressionado/foco de botão, card
hover (eleva 6 px + brilho no cursor apenas em `pointer: fine`), menu mobile aberto,
reveal por scroll, parallax de 6% e queda para fade quando `prefers-reduced-motion`.

## Assets

`assets/logo-branca.png` e `logo-preta.png` — logo original com alfa por luminância
(sem redesenho). `assets/hero-atletas.png` — recorte dos atletas do poster aprovado,
fade alfa de 130 px na borda esquerda. Gerados por `prep_assets.py` e `crop.py`.
