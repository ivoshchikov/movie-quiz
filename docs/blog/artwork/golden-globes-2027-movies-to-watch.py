"""Draw the Hard Quiz watch-plan cover and its listing rendition with Pillow."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[3]
ASSETS = ROOT / "frontend/public/blog-assets"
SLUG = "golden-globes-2027-movies-to-watch"
CANVAS = (1200, 675)
LEFT, RIGHT = 80, 1120
FILMS = (
    ("Toy Story 5", 102, "1 h 42 m", "#6bcdbd"),
    ("Obsession", 108, "1 h 48 m", "#e79a89"),
    ("La Bola Negra", 160, "about 2 h 40 m", "#f0c076"),
)


def draw_cover():
    image = Image.new("RGB", CANVAS)
    draw = ImageDraw.Draw(image)
    for y in range(CANVAS[1]):
        blend = y / (CANVAS[1] - 1)
        fill = tuple(round(top + blend * (bottom - top))
                     for top, bottom in zip((35, 29, 49), (14, 17, 26)))
        draw.line((0, y, CANVAS[0], y), fill=fill)

    heading = ImageFont.truetype("DejaVuSans-Bold.ttf", 50)
    film_font = ImageFont.truetype("DejaVuSans-Bold.ttf", 30)
    duration_font = ImageFont.truetype("DejaVuSans.ttf", 29)
    tick_font = ImageFont.truetype("DejaVuSans.ttf", 23)
    draw.text((LEFT, 50), "Three nights before the Globes", font=heading, fill="#faf2e2")
    draw.text((LEFT, 119), "6 h 10 m of film time", font=duration_font, fill="#eac892")

    pixels_per_minute = (RIGHT - LEFT) / 180
    for minutes, label, anchor in ((0, "0", "la"), (60, "1 h", "ma"),
                                    (120, "2 h", "ma"), (180, "3 h", "ra")):
        x = round(LEFT + minutes * pixels_per_minute)
        draw.line((x, 177, x, 573), fill="#494052", width=2)
        draw.text((x, 590), label, font=tick_font, fill="#d2c5d6", anchor=anchor)

    for index, (title, minutes, duration, color) in enumerate(FILMS):
        y = 193 + index * 120
        draw.text((LEFT, y), title, font=film_font, fill="#faf2e2")
        draw.text((RIGHT, y), duration, font=duration_font, fill="#faf2e2", anchor="ra")
        top = y + 46
        end = round(LEFT + minutes * pixels_per_minute)
        draw.rounded_rectangle((LEFT, top, end, top + 46), 5, fill=color)
        for hole in range(LEFT + 10, end - 16, 24):
            for edge in (top + 5, top + 33):
                draw.rounded_rectangle((hole, edge, hole + 11, edge + 7), 2, fill="#2b2535")

    return image


if __name__ == "__main__":
    cover = draw_cover()
    cover.save(ASSETS / f"{SLUG}.webp", quality=86, method=6)
    listing = cover.resize((640, 360), Image.Resampling.LANCZOS)
    listing.save(ASSETS / f"{SLUG}-640.webp", quality=84, method=6)
