"""Draw the Hard Quiz countdown cover and its 640px listing rendition."""

from math import cos, radians, sin
from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[3]
ASSETS = ROOT / "frontend/public/blog-assets"
WIDTH, HEIGHT = 1200, 675
CENTER = (820, 306)


def clock_point(distance, angle):
    direction = radians(angle - 90)
    return (
        round(CENTER[0] + distance * cos(direction)),
        round(CENTER[1] + distance * sin(direction)),
    )


def draw_cover():
    image = Image.new("RGB", (WIDTH, HEIGHT), "#101b30")
    draw = ImageDraw.Draw(image)
    draw.polygon([(0, 0), (658, 0), (410, 675), (0, 675)], fill="#142740")
    draw.polygon([(0, 477), (1200, 190), (1200, 675), (0, 675)], fill="#162137")

    for x, y, size in [(125, 152, 8), (263, 225, 5), (373, 100, 8),
                       (495, 165, 12), (1044, 104, 7), (1097, 371, 9)]:
        draw.line((x - size, y, x + size, y), fill="#e1ae6e", width=2)
        draw.line((x, y - size, x, y + size), fill="#e1ae6e", width=2)

    cx, cy = CENTER
    draw.ellipse((cx - 208, cy - 208, cx + 208, cy + 208),
                 fill="#253b56", outline="#e1ae6e", width=3)
    draw.ellipse((cx - 180, cy - 180, cx + 180, cy + 180),
                 fill="#101b30", outline="#54758a", width=2)
    for index in range(60):
        inner = 147 if index % 5 == 0 else 158
        draw.line((clock_point(inner, index * 6), clock_point(166, index * 6)),
                  fill="#e1ae6e" if index % 5 == 0 else "#54758a",
                  width=4 if index % 5 == 0 else 2)

    draw.line((CENTER, clock_point(105, 355)), fill="#f3d09a", width=10)
    draw.line((CENTER, clock_point(138, 300)), fill="#f3d09a", width=6)
    draw.ellipse((cx - 10, cy - 10, cx + 10, cy + 10), fill="#e1ae6e")

    strip = Image.new("RGBA", (802, 138))
    film = ImageDraw.Draw(strip)
    film.rounded_rectangle((0, 0, 801, 137), radius=13, fill="#233750",
                           outline="#e1ae6e", width=2)
    for index in range(6):
        x = 20 + index * 130
        film.rectangle((x, 27, x + 120, 110), fill="#17283c", outline="#54758a", width=2)
    for x in range(19, 785, 24):
        for y in (9, 120):
            film.rounded_rectangle((x, y, x + 12, y + 8), radius=2, fill="#e1ae6e")

    strip = strip.rotate(15, resample=Image.Resampling.BICUBIC, expand=True)
    image.paste(strip, (-35, 352), strip)
    return image


if __name__ == "__main__":
    cover = draw_cover()
    cover.save(ASSETS / "new-years-eve-movies.webp", lossless=True, method=6)
    cover.resize((640, 360), Image.Resampling.LANCZOS).save(
        ASSETS / "new-years-eve-movies-640.webp", lossless=True, method=6
    )
