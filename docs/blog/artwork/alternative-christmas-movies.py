"""Render the original four-panel Hard Quiz holiday illustration with Pillow."""
from pathlib import Path

from PIL import Image, ImageDraw


def render():
    art = Image.new("RGB", (2400, 1350), "#151a2a")
    draw = ImageDraw.Draw(art)

    def box(coords, ink):
        draw.rectangle(tuple(round(value * 2) for value in coords), fill=ink)

    def oval(coords, ink):
        draw.ellipse(tuple(round(value * 2) for value in coords), fill=ink)

    def shape(points, ink):
        draw.polygon([(round(x * 2), round(y * 2)) for x, y in points], fill=ink)

    # A school window in the late afternoon.
    box((80, 90, 600, 337), "#73483f")
    box((80, 275, 600, 337), "#4a3138")
    box((231, 130, 450, 302), "#382935")
    box((243, 142, 438, 285), "#f8b96c")
    oval((340, 168, 392, 220), "#ffd79d")
    shape([(243, 259), (298, 229), (350, 248), (400, 231), (438, 258), (438, 285), (243, 285)], "#cd7964")
    box((336, 140, 344, 289), "#382935")
    box((239, 209, 441, 217), "#382935")
    box((215, 287, 466, 302), "#e8a47f")

    # A winter street lit by signs.
    box((600, 90, 1120, 337), "#273c52")
    shape([(600, 337), (777, 246), (943, 246), (1120, 337)], "#4e7278")
    shape([(600, 108), (777, 173), (777, 246), (600, 337)], "#1c2a42")
    shape([(1120, 111), (943, 167), (943, 246), (1120, 337)], "#19263b")
    for x, y, color in [(637, 157, "#81d7cb"), (682, 188, "#f7b466"), (1004, 176, "#ff927d"), (1055, 151, "#81d7cb")]:
        box((x, y, x + 24, y + 61), color)
    shape([(797, 337), (856, 248), (871, 248), (903, 337)], "#7ba19e")
    for x, y in [(799, 164), (823, 194), (867, 147), (914, 119), (928, 206)]:
        oval((x, y, x + 5, y + 5), "#c7e0d3")

    # A department-store display and gift.
    box((80, 337, 600, 585), "#355b57")
    box((80, 515, 600, 585), "#254344")
    box((211, 374, 472, 534), "#203b40")
    box((223, 385, 460, 516), "#d8aa88")
    shape([(226, 387), (300, 387), (395, 514), (333, 514)], "#efcba6")
    box((240, 498, 446, 516), "#b87f67")
    box((297, 458, 384, 499), "#b34e53")
    box((292, 448, 390, 461), "#e17670")
    box((333, 447, 346, 499), "#ffd891")
    oval((311, 427, 343, 450), "#f6bc76")
    oval((338, 427, 370, 450), "#f6bc76")

    # A lone Christmas tree at the center of a dark plaza.
    box((600, 337, 1120, 585), "#2c283f")
    shape([(706, 585), (846, 488), (870, 488), (1025, 585)], "#514158")
    box((854, 508, 866, 550), "#c18a72")
    for y, width, color in [(404, 45, "#729182"), (430, 64, "#54796d"), (458, 82, "#41685f")]:
        shape([(860, y), (860 - width, y + 75), (860 + width, y + 75)], color)
    for x, y in [(853, 413), (848, 456), (880, 466), (831, 488), (864, 500), (893, 511)]:
        oval((x, y, x + 8, y + 8), "#ffc582")
    oval((856, 389, 865, 398), "#ffe2a5")

    draw.line([(160, 674), (2240, 674)], fill="#151a2a", width=6)
    draw.line([(1200, 180), (1200, 1170)], fill="#151a2a", width=6)
    return art


if __name__ == "__main__":
    assets = Path(__file__).resolve().parents[3] / "frontend/public/blog-assets"
    picture = render()
    for width, height, suffix in [(1200, 675, ""), (640, 360, "-640")]:
        picture.resize((width, height), Image.Resampling.LANCZOS).save(
            assets / f"alternative-christmas-movies{suffix}.webp", quality=86, method=6
        )
