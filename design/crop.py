"""Recorta os atletas do poster desktop e aplica fade alfa na borda esquerda.

Origem: poster aprovado (1672x941). O recorte exclui o cabecalho, a barra e os
cards do poster; a borda esquerda recebe rampa de alfa para integrar ao fundo preto.
"""
from PIL import Image, ImageDraw

ROOT = "C:/Users/User/Documents/Mega Fitness Academia"
poster = Image.open(f"{ROOT}/c8cf8d7c-c8a7-498f-95a0-3e20cd7446ae.png").convert("RGB")
img = poster.crop((868, 104, 1672, 834)).convert("RGBA")

w, h = img.size
FADE = 130
mask = Image.new("L", (w, h), 255)
d = ImageDraw.Draw(mask)
for x in range(FADE):
    d.line([(x, 0), (x, h)], fill=int(255 * (x / FADE) ** 1.4))
img.putalpha(mask)
img.save(f"{ROOT}/design/assets/hero-atletas.png")
print(img.size)
