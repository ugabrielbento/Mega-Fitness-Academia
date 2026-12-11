"""Gera imagens otimizadas do site (WebP) e favicons a partir dos assets do design.

Rodar: uv run --with pillow python site/scripts/images.py
"""
import os
from PIL import Image

SRC = "C:/Users/User/Documents/Mega Fitness Academia/design/assets"
OUT = "C:/Users/User/Documents/Mega Fitness Academia/site"
PUB = f"{OUT}/public"
ASSETS = f"{OUT}/src/assets"
os.makedirs(ASSETS, exist_ok=True)
os.makedirs(PUB, exist_ok=True)

hero = Image.open(f"{SRC}/hero-atletas.png").convert("RGBA")
for w in (878, 520):
    h = round(hero.height * w / hero.width)
    hero.resize((w, h), Image.LANCZOS).save(f"{ASSETS}/hero-{w}.webp", "WEBP", quality=80, method=6)
print("hero", hero.size)

logo = Image.open(f"{SRC}/logo-branca.png").convert("RGBA")
for w in (206, 132):
    h = round(logo.height * w / logo.width)
    logo.resize((w, h), Image.LANCZOS).save(f"{ASSETS}/logo-{w}.webp", "WEBP", quality=88, method=6)
print("logo", logo.size)

# favicon: emblema (parte superior da logo) em quadrado
emblem = logo.crop((200, 0, 745, 545)).resize((180, 180), Image.LANCZOS)
emblem.resize((64, 64), Image.LANCZOS).save(f"{PUB}/favicon.png")
emblem.save(f"{PUB}/apple-touch-icon.png")

# O card social e gerado por design/card_social.py (composicao de marca, nao print do site).
