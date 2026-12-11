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

# Card de compartilhamento: 1200x630 (mesmo padrão dos outros projetos), JPG < 300 KB,
# com o ano no nome — os scrapers guardam o preview por URL e ignoram conteúdo novo
# com o mesmo nome.
poster = Image.open("C:/Users/User/Documents/Mega Fitness Academia/c8cf8d7c-c8a7-498f-95a0-3e20cd7446ae.png").convert("RGB")
cartao = Image.new("RGB", (1200, 630), (8, 8, 8))
arte = poster.resize((round(poster.width * 630 / poster.height), 630), Image.LANCZOS)
cartao.paste(arte, ((1200 - arte.width) // 2, 0))
cartao.save(f"{PUB}/social-mega-fitness-2026.jpg", "JPEG", quality=84, optimize=True, progressive=True)
print("card", cartao.size, os.path.getsize(f"{PUB}/social-mega-fitness-2026.jpg") // 1024, "KB")
