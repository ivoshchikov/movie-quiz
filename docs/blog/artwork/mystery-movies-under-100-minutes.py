"""Generate the original Hard Quiz artwork for the short mystery guide."""

from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[3]
OUTPUT = ROOT / "frontend/public/blog-assets"
SLUG = "mystery-movies-under-100-minutes"
RUNTIMES = (70, 90, 91, 96)
COLORS = ("#8ed0e3", "#9abce9", "#c5b3e8", "#f0bf7a")


def draw_cover() -> Image.Image:
    width, height = 1200, 675
    image = Image.new("RGB", (width, height))
    draw = ImageDraw.Draw(image)
    for y in range(height):
        offset = y * 14 // height
        draw.line((0, y, width, y), fill=(15 + offset, 22 + offset, 34 + offset))

    start, end = 140, 1060
    track = end - start
    draw.rounded_rectangle((94, 78, 1106, 597), radius=28, fill="#131e2f", outline="#36485e", width=2)
    for marker in range(11):
        x = start + track * marker // 10
        draw.line((x, 121, x, 553), fill="#26394e" if marker % 5 else "#3d5267", width=2)

    for row, (minutes, color) in enumerate(zip(RUNTIMES, COLORS)):
        y = 142 + row * 108
        stop = start + track * minutes // 100
        draw.rounded_rectangle((start, y + 26, end, y + 34), radius=4, fill="#385069")
        draw.rounded_rectangle((start, y, stop, y + 60), radius=8, fill=color)
        draw.rounded_rectangle((start + 8, y + 20, stop - 8, y + 40), radius=3, fill="#20354b")
        for x in range(start + 12, stop - 14, 30):
            for top in (y + 6, y + 46):
                draw.rounded_rectangle((x, top, x + 13, top + 8), radius=2, fill="#131e2f")
        draw.line((stop, y - 6, stop, y + 66), fill="#f3f5f8", width=2)

    return image


def save_covers() -> None:
    cover = draw_cover()
    cover.save(OUTPUT / f"{SLUG}.webp", lossless=True, method=6)
    small = cover.resize((640, 360), Image.Resampling.LANCZOS)
    small.save(OUTPUT / f"{SLUG}-640.webp", lossless=True, method=6)


if __name__ == "__main__":
    save_covers()
