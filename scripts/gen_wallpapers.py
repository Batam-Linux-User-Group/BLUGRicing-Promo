#!/usr/bin/env python3
"""Generate 4 original 1920x1080 minimalist wallpapers for BLUGRicing (pure Python)."""

import math
import struct
import zlib
from pathlib import Path

OUT_DIR = Path("/home/modomkuy/Videos/BLUGRicing-Promo/public/assets/wallpapers")
W, H = 1920, 1080


def hex_rgb(h: str):
    h = h.lstrip("#")
    return int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)


def write_png(path: Path, buf: bytearray):
    def chunk(tag: bytes, data: bytes) -> bytes:
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    raw = bytearray()
    stride = W * 3
    for y in range(H):
        raw.append(0)
        raw.extend(buf[y * stride : (y + 1) * stride])

    ihdr = struct.pack(">IIBBBBB", W, H, 8, 2, 0, 0, 0)
    idat = zlib.compress(bytes(raw), level=6)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", idat) + chunk(b"IEND", b"")
    path.write_bytes(png)


def new_canvas(bg_hex: str) -> bytearray:
    r, g, b = hex_rgb(bg_hex)
    return bytearray([r, g, b] * (W * H))


def put_px(buf: bytearray, x: int, y: int, rgb):
    if 0 <= x < W and 0 <= y < H:
        idx = (y * W + x) * 3
        buf[idx], buf[idx + 1], buf[idx + 2] = rgb


def fill_rect(buf: bytearray, x0: int, y0: int, x1: int, y1: int, rgb):
    for y in range(max(0, y0), min(H, y1)):
        for x in range(max(0, x0), min(W, x1)):
            put_px(buf, x, y, rgb)


def fill_circle(buf: bytearray, cx: int, cy: int, rad: int, rgb):
    r2 = rad * rad
    for y in range(cy - rad, cy + rad + 1):
        for x in range(cx - rad, cx + rad + 1):
            if (x - cx) ** 2 + (y - cy) ** 2 <= r2:
                put_px(buf, x, y, rgb)


def draw_ring(buf: bytearray, cx: int, cy: int, rad: int, thick: int, rgb):
    r_in = (rad - thick) ** 2
    r_out = (rad + thick) ** 2
    for y in range(cy - rad - thick, cy + rad + thick + 1):
        for x in range(cx - rad - thick, cx + rad + thick + 1):
            d2 = (x - cx) ** 2 + (y - cy) ** 2
            if r_in <= d2 <= r_out:
                put_px(buf, x, y, rgb)


def draw_dot_grid(buf: bytearray, spacing: int, dot_hex: str, rad: int = 1):
    rgb = hex_rgb(dot_hex)
    for y in range(spacing // 2, H, spacing):
        for x in range(spacing // 2, W, spacing):
            fill_circle(buf, x, y, rad, rgb)


def make_all():
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    # 1. Aphelion Grid
    b1 = new_canvas("#101319")
    draw_dot_grid(b1, 40, "#232a38", 1)
    line_col = hex_rgb("#2a3245")
    fill_rect(b1, 220, 140, W - 220, 142, line_col)
    fill_rect(b1, 220, H - 142, W - 220, H - 140, line_col)
    fill_rect(b1, W // 2 - 140, H // 2, W // 2 + 140, H // 2 + 2, hex_rgb("#3A435A"))
    fill_rect(b1, W // 2, H // 2 - 140, W // 2 + 2, H // 2 + 140, hex_rgb("#3A435A"))
    fill_circle(b1, W // 2, H // 2, 6, hex_rgb("#E34F4F"))
    write_png(OUT_DIR / "blug-01-aphelion-grid.png", b1)

    # 2. Everblush Orbit
    b2 = new_canvas("#141b1e")
    draw_dot_grid(b2, 48, "#1f282b", 1)
    cx, cy = int(W * 0.62), H // 2
    for r in (160, 260, 380):
        draw_ring(b2, cx, cy, r, 1, hex_rgb("#2a3337"))
    fill_rect(b2, 180, cy, cx - 380, cy + 2, hex_rgb("#323c40"))
    fill_circle(b2, cx - 260, cy, 7, hex_rgb("#e57474"))
    write_png(OUT_DIR / "blug-02-everblush-orbit.png", b2)

    # 3. Everforest Strata
    b3 = new_canvas("#1e2326")
    draw_dot_grid(b3, 44, "#2a3135", 1)
    for idx, y in enumerate(range(300, 820, 65)):
        col = hex_rgb("#343f44") if idx % 2 == 0 else hex_rgb("#272e33")
        fill_rect(b3, 240, y, W - 240, y + 2, col)
    fill_rect(b3, 240, 495, 420, 498, hex_rgb("#e67e80"))
    write_png(OUT_DIR / "blug-03-everforest-strata.png", b3)

    # 4. BLUG Monolith
    b4 = new_canvas("#101319")
    draw_dot_grid(b4, 36, "#1c222d", 1)
    fill_rect(b4, 720, 220, 1200, 860, hex_rgb("#171b24"))
    fill_rect(b4, 720, 220, 860, 224, hex_rgb("#E34F4F"))
    fill_circle(b4, 960, 540, 6, hex_rgb("#dadada"))
    write_png(OUT_DIR / "blug-04-blug-monolith.png", b4)
    print("Generated 4 wallpapers cleanly")


if __name__ == "__main__":
    make_all()
