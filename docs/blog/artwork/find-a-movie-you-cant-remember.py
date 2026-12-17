"""Render original film-clue artwork and its smaller listing variant."""

from pathlib import Path

from PIL import Image, ImageDraw


SLUG = "find-a-movie-you-cant-remember"
OUTPUT = Path(__file__).resolve().parents[3] / "frontend/public/blog-assets"


def draw_cover() -> Image.Image:
    width, height = 1200, 675
    image = Image.new("RGB", (width, height))
    draw = ImageDraw.Draw(image)
    for y in range(height):
        offset = y * 18 // height
        draw.line((0, y, width, y), fill=(14 + offset, 21 + offset, 34 + offset))

    # Four cards suggest a still, a line, a performer and an object.
    draw.rounded_rectangle((63, 180, 1137, 495), radius=25, fill="#131e2e", outline="#47627b", width=3)
    for x in range(90, 1110, 39):
        for y in (198, 462):
            draw.rounded_rectangle((x, y, x + 17, y + 15), radius=4, fill="#7693ad")
    for x, color in zip((86, 346, 606, 866), ("#224967", "#413961", "#294f53", "#514135")):
        draw.rounded_rectangle((x, 229, x + 248, 447), radius=12, fill=color)

    # Crop corners and a simple landscape, drawn without film material.
    for x, horizontal in ((129, 1), (292, -1)):
        for y, vertical in ((265, 1), (412, -1)):
            draw.line([(x + 25 * horizontal, y), (x, y), (x, y + 25 * vertical)],
                      fill="#b9ddf4", width=6)
    draw.ellipse((227, 283, 257, 313), fill="#f3ce8e")
    draw.polygon(((143, 385), (184, 326), (206, 349), (232, 320), (279, 385)), fill="#8bbadc")

    for x in (425, 484):
        draw.rounded_rectangle((x, 332, x + 35, 369), radius=7, fill="#d2c4f1")
        draw.polygon(((x + 3, 351), (x + 3, 324), (x + 30, 302), (x + 30, 318)), fill="#d2c4f1")

    skin = "#a9e3dd"
    draw.ellipse((694, 271, 769, 353), fill=skin)
    draw.polygon(((752, 295), (782, 321), (766, 331), (765, 350), (743, 361),
                  (743, 387), (707, 387), (706, 333)), fill=skin)
    draw.rounded_rectangle((668, 377, 804, 408), radius=15, fill=skin)

    gold = "#f4ce91"
    draw.rounded_rectangle((908, 287, 1072, 369), radius=9, fill=gold)
    draw.rectangle((916, 351, 1065, 372), fill="#fff0cf")
    for x in range(931, 1062, 16):
        draw.line((x, 353, x, 371), fill="#514135", width=3)
    for x in (922, 1054):
        draw.rounded_rectangle((x, 367, x + 11, 407), radius=3, fill=gold)
    draw.line((1042, 405, 1151, 540), fill="#0f1827", width=25)
    draw.line((1044, 407, 1147, 535), fill="#f4ce91", width=13)
    draw.ellipse((882, 240, 1100, 449), outline="#101927", width=15)
    draw.ellipse((884, 242, 1098, 447), outline="#ffdb9c", width=7)

    return image


def save_covers() -> None:
    cover = draw_cover()
    cover.save(OUTPUT / f"{SLUG}.webp", lossless=True, method=6)
    cover.resize((640, 360), Image.Resampling.LANCZOS).save(
        OUTPUT / f"{SLUG}-640.webp", lossless=True, method=6
    )


if __name__ == "__main__":
    save_covers()
