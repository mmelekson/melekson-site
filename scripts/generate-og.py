#!/usr/bin/env python3
"""Render 1200x630 social cards into public/og/.

Requires Pillow and the Liberation fonts (Debian/Ubuntu fonts-liberation).
The PNGs are committed, so the site build does not run this script.
"""
import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "og"
CONTENT = ROOT / "src" / "data" / "content.js"
SERIF = "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf"
SANS = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"
SANS_BOLD = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"

W, H = 1200, 630
GREEN = (26, 58, 42)
CREAM = (250, 248, 245)
CREAM_DIM = (232, 226, 216)
RULE = (212, 203, 190)


def font(path, size):
    return ImageFont.truetype(path, size)


def wrap(draw, text, face, max_width):
    words = text.split()
    lines, line = [], ""
    for word in words:
        trial = word if not line else f"{line} {word}"
        if draw.textlength(trial, font=face) <= max_width:
            line = trial
        else:
            if line:
                lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


def base():
    image = Image.new("RGB", (W, H), GREEN)
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, 18, H), fill=CREAM)
    return image, draw


def monogram(draw, x, y, size=72):
    draw.rounded_rectangle((x, y, x + size, y + size), radius=14, fill=CREAM)
    mark = font(SERIF, int(size * 0.62))
    bbox = draw.textbbox((0, 0), "M", font=mark)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text((x + (size - tw) / 2 - bbox[0], y + (size - th) / 2 - bbox[1] - 2), "M", font=mark, fill=GREEN)


def footer(draw, label):
    draw.line((88, 548, W - 72, 548), fill=(61, 92, 74), width=2)
    draw.text((88, 566), label, font=font(SANS, 24), fill=RULE)


def default_card():
    image, draw = base()
    monogram(draw, 88, 64)
    draw.text((180, 84), "MELEKSON.COM", font=font(SANS_BOLD, 22), fill=RULE)
    draw.text((88, 230), "Myron Melekson", font=font(SERIF, 84), fill=CREAM)
    draw.text((88, 340), "Founder & CEO of Mpower", font=font(SANS, 36), fill=CREAM_DIM)
    footer(draw, "Aventura, Florida  ·  AI operations and healthcare AI")
    return image


def post_card(title, category, date):
    image, draw = base()
    monogram(draw, 88, 56, 56)
    meta = "  ·  ".join(part for part in (category, date, "melekson.com") if part)
    draw.text((164, 70), meta.upper(), font=font(SANS_BOLD, 20), fill=RULE)
    face = font(SERIF, 64)
    lines = wrap(draw, title, face, W - 88 - 72)
    if len(lines) > 4:
        face = font(SERIF, 52)
        lines = wrap(draw, title, face, W - 88 - 72)
    y = 180
    for line in lines[:5]:
        draw.text((88, y), line, font=face, fill=CREAM)
        y += int(face.size * 1.15)
    footer(draw, "Myron Melekson  ·  Founder & CEO of Mpower")
    return image


def posts():
    text = CONTENT.read_text()
    found = re.findall(
        r'slug:\s*"([^"]+)"\s*,\s*title:\s*"([^"]+)"\s*,\s*date:\s*"([^"]+)"\s*,\s*category:\s*"([^"]+)"',
        text,
    )
    if len(found) < 5:
        raise SystemExit(f"expected writing posts in content.js, found {len(found)}")
    return found


def main():
    writing = OUT / "writing"
    writing.mkdir(parents=True, exist_ok=True)
    default_card().save(OUT / "default.png", "PNG", optimize=True)
    for slug, title, date, category in posts():
        post_card(title, category, date).save(writing / f"{slug}.png", "PNG", optimize=True)
        print(slug)
    print(f"wrote {OUT}")


if __name__ == "__main__":
    main()
