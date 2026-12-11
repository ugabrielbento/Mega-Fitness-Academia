"""Extrai os assets do projeto a partir dos arquivos originais aprovados.

- logo.png (1080x1920, preta sobre branco) -> versoes branca/preta com fundo transparente,
  recortadas nas margens, sem redesenho (mapa de luminancia -> alpha).
- poster desktop (1672x941) -> recorte dos dois atletas (metade direita), sem textos.
Rodar: uv run --with pillow python design/prep_assets.py
"""
import os
from PIL import Image, ImageChops

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "design", "assets")
os.makedirs(OUT, exist_ok=True)


def find(prefix):
    for name in os.listdir(ROOT):
        if name.startswith(prefix) and name.lower().endswith(".png"):
            return os.path.join(ROOT, name)
    raise SystemExit(f"arquivo nao encontrado: {prefix}")


# ---- logo: recorte das margens brancas + alpha pela luminancia ----
src = Image.open(os.path.join(ROOT, "logo.png")).convert("RGB")
diff = ImageChops.difference(src, Image.new("RGB", src.size, (255, 255, 255))).convert("L")
bbox = diff.point(lambda p: 255 if p > 12 else 0).getbbox()
logo = src.crop(bbox)
alpha = logo.convert("L").point(lambda p: 255 - p)
for name, rgb in (("logo-branca.png", (255, 255, 255)), ("logo-preta.png", (8, 8, 8))):
    out = Image.new("RGBA", logo.size, rgb + (0,))
    out.putalpha(alpha)
    out.save(os.path.join(OUT, name))
print("logo:", logo.size)

# ---- atletas: recorte da metade direita do poster desktop ----
poster = Image.open(find("c8cf8d7c")).convert("RGB")
print("poster:", poster.size)
hero = poster.crop((812, 0, poster.width, 834))
hero.save(os.path.join(OUT, "hero-atletas.png"))
print("hero:", hero.size)
