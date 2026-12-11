"""Converte as fontes woff2 do site para ttf (uso do Pillow no card social)."""
import os

from fontTools.ttLib import TTFont

SRC = "site/src/assets/fonts"
OUT = "design/fonts"
os.makedirs(OUT, exist_ok=True)

for nome, destino in [
    ("barlow-condensed-800-italic-latin", "barlow800i"),
    ("barlow-condensed-300-latin", "barlow300"),
    ("inter-var-latin", "inter"),
]:
    fonte = TTFont(f"{SRC}/{nome}.woff2")
    fonte.flavor = None
    fonte.save(f"{OUT}/{destino}.ttf")
    print(destino, "ok")
