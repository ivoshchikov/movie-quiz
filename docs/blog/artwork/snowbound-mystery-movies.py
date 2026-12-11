"""Draw the original Hard Quiz winter cover and its listing rendition."""

from pathlib import Path
from random import Random

from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[3]
ASSETS = ROOT / "frontend/public/blog-assets"
WIDTH, HEIGHT = 1200, 675
PANEL_WIDTH, PANEL_HEIGHT = 576, 313
INK = "#162a3d"
SNOW = "#c5d6e0"
LIGHT = "#e9ab64"


def landscape(sky, ridge, peaks):
    panel = Image.new("RGB", (PANEL_WIDTH, PANEL_HEIGHT), sky)
    draw = ImageDraw.Draw(panel)
    draw.polygon([*peaks, (PANEL_WIDTH, PANEL_HEIGHT), (0, PANEL_HEIGHT)], fill=ridge)
    draw.polygon([(0, 243), (144, 231), (364, 254), (576, 232), (576, 313), (0, 313)], fill=SNOW)
    return panel, draw


def draw_cover():
    image = Image.new("RGB", (WIDTH, HEIGHT), "#102031")
    trail, draw = landscape("#b0c6d3", "#6f8da2", [(0, 153), (128, 65), (224, 169), (338, 106), (576, 181)])
    draw.polygon([(0, 270), (207, 220), (278, 226), (193, 265), (158, 313), (0, 313)], fill="#e1eaf0")
    for x, y, size in [(75, 299, 12), (116, 286, 10), (138, 274, 8), (173, 261, 7), (185, 251, 5), (207, 241, 4)]:
        draw.ellipse((x - size, y - size // 3, x + size, y + size // 3), fill="#48657c")

    estate, draw = landscape("#647f96", "#425c73", [(0, 175), (135, 120), (266, 154), (452, 79), (576, 154)])
    draw.rectangle((221, 175, 375, 249), fill=INK)
    draw.polygon([(205, 182), (296, 120), (390, 182)], fill=INK)
    draw.rectangle((272, 198, 288, 220), fill="#92a8b8")
    draw.rectangle((309, 198, 325, 220), fill="#92a8b8")
    draw.rectangle((289, 222, 304, 249), fill="#243f55")

    outpost, draw = landscape("#678298", "#8ba6b8", [(0, 172), (70, 127), (179, 165), (278, 104), (441, 147), (576, 116)])
    draw.rectangle((302, 197, 441, 238), fill=INK)
    draw.polygon([(289, 199), (319, 175), (419, 175), (454, 199)], fill="#244158")
    draw.rectangle((328, 210, 351, 217), fill="#88b8ce")
    draw.line((401, 178, 401, 133), fill=INK, width=3)
    draw.line((382, 142, 419, 142), fill=INK, width=2)
    draw.line((389, 134, 412, 150), fill=INK, width=2)

    lodge, draw = landscape("#3a5369", "#253d54", [(0, 165), (130, 110), (267, 155), (383, 93), (576, 169)])
    draw.rectangle((178, 199, 390, 250), fill=INK)
    draw.polygon([(159, 200), (234, 161), (369, 161), (409, 200)], fill="#263e53")
    draw.line((160, 198, 233, 160, 370, 160, 408, 198), fill="#a5becf", width=4)
    for x in (213, 248, 324, 359):
        draw.rectangle((x, 218, x + 17, 230), fill=LIGHT)
    rng = Random(15)
    for _ in range(110):
        x, y = rng.randrange(WIDTH // 2), rng.randrange(260)
        draw.line((x, y, x + rng.randrange(8, 24), y - 4), fill="#98aebb")

    for panel, position in [(trail, (16, 16)), (estate, (608, 16)), (outpost, (16, 345)), (lodge, (608, 345))]:
        image.paste(panel, position)
    return image


if __name__ == "__main__":
    cover = draw_cover()
    cover.save(ASSETS / "snowbound-mystery-movies.webp", lossless=True, method=6)
    cover.resize((640, 360), Image.Resampling.LANCZOS).save(
        ASSETS / "snowbound-mystery-movies-640.webp", lossless=True, method=6
    )
