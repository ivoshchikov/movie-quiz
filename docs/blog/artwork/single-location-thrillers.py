"""Draw the Hard Quiz cover with four abstract spaces viewed from above."""

from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[3]
ASSETS = ROOT / "frontend/public/blog-assets"
WIDTH, HEIGHT = 1200, 675
INK = "#26354a"
WALL = "#9cbbbe"
SIGNAL = "#f3a75d"


def draw_cover():
    image = Image.new("RGB", (WIDTH, HEIGHT), "#101a29")
    draw = ImageDraw.Draw(image)
    for x0 in (36, 326, 616, 906):
        draw.rounded_rectangle((x0, 80, x0 + 258, 595), radius=13, fill=INK)

    # Booth: narrow walls and a handset facing the open street.
    for y in range(183, 500, 33):
        draw.line((55, y, 275, y), fill="#33465c", width=2)
    draw.rectangle((94, 210, 236, 465), fill="#1a2636", outline=WALL, width=5)
    draw.rounded_rectangle((133, 283, 197, 391), radius=12, fill="#45616c")
    draw.arc((137, 299, 192, 375), 85, 270, fill=SIGNAL, width=8)
    draw.ellipse((138, 299, 157, 319), fill=SIGNAL)
    draw.ellipse((138, 355, 157, 375), fill=SIGNAL)

    # Car: the road continues beyond the cabin.
    for x in (347, 565):
        draw.line((x, 116, x, 561), fill="#476172", width=3)
    draw.rounded_rectangle((369, 204, 542, 470), radius=49, fill="#1a2636", outline=WALL, width=5)
    draw.rounded_rectangle((387, 256, 524, 417), radius=24, fill="#405866")
    draw.line((392, 290, 519, 290), fill=WALL, width=4)
    for x in (410, 477):
        draw.rounded_rectangle((x, 315, x + 24, 380), radius=8, fill=SIGNAL if x == 410 else "#65828b")

    # Dispatch: desk, two displays and a signal crossing them.
    draw.rectangle((654, 244, 836, 398), fill="#1a2636", outline=WALL, width=4)
    for x in (670, 756):
        draw.rectangle((x, 263, x + 63, 317), fill="#405866")
    draw.line([(675, 293), (694, 293), (704, 277), (714, 305), (726, 293), (747, 293),
               (765, 293), (773, 281), (785, 304), (794, 293), (813, 293)], fill=SIGNAL, width=4)
    draw.rounded_rectangle((721, 421, 769, 464), radius=11, fill=WALL)

    # Exam: eight desks and a blank sheet.
    draw.rectangle((943, 201, 1128, 473), fill="#1a2636", outline=WALL, width=4)
    for x in (973, 1059):
        for y in (232, 289, 346, 403):
            draw.rounded_rectangle((x, y, x + 40, y + 34), radius=3, fill="#45616c")
    draw.rectangle((985, 241, 1000, 257), fill=SIGNAL)
    return image


if __name__ == "__main__":
    cover = draw_cover()
    cover.save(ASSETS / "single-location-thrillers.webp", lossless=True, method=6)
    cover.resize((640, 360), Image.Resampling.LANCZOS).save(
        ASSETS / "single-location-thrillers-640.webp", lossless=True, method=6
    )
