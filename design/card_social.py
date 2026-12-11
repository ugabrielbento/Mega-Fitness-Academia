"""Monta o card de compartilhamento (Open Graph) 1200x630.

Composição de marca, não um print do site: logo + título + assinatura à esquerda,
atletas à direita com fade para o preto. Salva em site/public/.
Rodar: uv run --with pillow python design/card_social.py
"""
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
ROOT = "C:/Users/User/Documents/Mega Fitness Academia"
FONTS = f"{ROOT}/design/fonts"

card = Image.new("RGB", (W, H), (8, 8, 8))

# brilho quente bem discreto atrás da área da imagem
brilho = Image.new("L", (W, H), 0)
px = brilho.load()
for y in range(H):
    for x in range(0, W, 2):
        d = max(0.0, 1 - (((x - 900) ** 2 / 380**2) + ((y - 210) ** 2 / 300**2)) ** 0.5)
        px[x, y] = int(26 * d)
        px[min(x + 1, W - 1), y] = int(26 * d)
card.paste(Image.new("RGB", (W, H), (255, 121, 0)), (0, 0), brilho.point(lambda v: v))

# atletas à direita
hero = Image.open(f"{ROOT}/design/assets/hero-atletas.png").convert("RGBA")
altura = H
largura = round(hero.width * altura / hero.height)
hero = hero.resize((largura, altura), Image.LANCZOS)
card.paste(hero, (W - largura, 0), hero)

# fade inferior da imagem para o preto
fade = Image.new("RGBA", (largura, 150), (0, 0, 0, 0))
fd = ImageDraw.Draw(fade)
for i in range(150):
    fd.line([(0, i), (largura, i)], fill=(8, 8, 8, int(255 * (i / 149) ** 1.6)))
card.paste(fade, (W - largura, H - 150), fade)

draw = ImageDraw.Draw(card)
barlow = lambda s: ImageFont.truetype(f"{FONTS}/barlow800i.ttf", s)
barlow_leve = lambda s: ImageFont.truetype(f"{FONTS}/barlow300.ttf", s)
inter = ImageFont.truetype(f"{FONTS}/inter.ttf", 19)
inter_peq = ImageFont.truetype(f"{FONTS}/inter.ttf", 15)

X = 80

logo = Image.open(f"{ROOT}/design/assets/logo-branca.png").convert("RGBA")
lg = 138
logo = logo.resize((lg, round(logo.height * lg / logo.width)), Image.LANCZOS)
card.paste(logo, (X, 54), logo)

# título
f_titulo = barlow(84)
draw.text((X - 4, 232), "MEGA FITNESS", font=f_titulo, fill=(255, 255, 255))
# ACADEMIA com entreletra manual
f_marca = barlow_leve(26)
x = X + 2
for letra in "ACADEMIA":
    draw.text((x, 330), letra, font=f_marca, fill=(255, 255, 255))
    x += draw.textlength(letra, font=f_marca) + 21

# régua laranja
for i in range(210):
    a = 1 - abs(i - 105) / 105
    draw.line([(X + i, 400), (X + i, 402)], fill=(255, int(89 + 60 * (1 - a)), int(0 + 40 * (1 - a))))

# subtítulo
draw.text((X, 432), "Mais saúde, força e qualidade de vida", font=inter, fill=(216, 216, 216))
draw.text((X, 462), "para o seu dia a dia.", font=inter, fill=(216, 216, 216))

# assinatura
draw.text((X, 566), "Planos a partir de R$ 60/mês   ·   WhatsApp (88) 99211-9915", font=inter_peq, fill=(154, 154, 154))

card.save(f"{ROOT}/site/public/social-mega-fitness-academia-2026.jpg", "JPEG", quality=84, optimize=True, progressive=True)
print("card ok")
