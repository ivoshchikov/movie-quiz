"""Render the original Hard Quiz still life with Pillow."""
from pathlib import Path

from PIL import Image, ImageDraw


def render():
    art = Image.new("RGB", (2400, 1350), "#122627")
    draw = ImageDraw.Draw(art)

    for y in range(1350):
        green = 45 - int(14 * y / 1350)
        draw.line((0, y, 2400, y), fill=(green - 19, green, green - 1))

    draw.rounded_rectangle((108, 108, 2292, 1242), 34, outline="#607a62", width=4)
    draw.polygon([(0, 975), (2400, 920), (2400, 1350), (0, 1350)], fill="#263e35")
    draw.line((0, 975, 2400, 920), fill="#78917b", width=5)

    # Broad shadow shapes give the objects a shared tabletop.
    draw.ellipse((230, 942, 944, 1047), fill="#152a28")
    draw.ellipse((840, 990, 1640, 1094), fill="#152a28")
    draw.polygon([(1460, 916), (2208, 866), (2260, 1080), (1488, 1130)], fill="#192d28")

    # Candle plate, wax and flame.
    draw.ellipse((310, 859, 804, 1000), fill="#a26e47")
    draw.ellipse((310, 847, 804, 949), fill="#e1a868")
    draw.ellipse((383, 858, 732, 920), fill="#9d6043")
    draw.rounded_rectangle((480, 536, 636, 892), 26, fill="#e6c590")
    draw.polygon([(614, 548), (636, 546), (636, 870), (610, 884)], fill="#b68b65")
    draw.ellipse((480, 522, 636, 569), fill="#fbdda3")
    draw.line((556, 532, 555, 466), fill="#422e2b", width=10)
    draw.polygon([(552, 298), (592, 397), (598, 453), (579, 485),
                  (542, 491), (510, 464), (506, 428)], fill="#f3a156")
    draw.polygon([(555, 373), (574, 450), (558, 479), (531, 459)], fill="#fff0b2")

    # Brass pocket watch with a simple face and a chain.
    draw.arc((891, 448, 1595, 1196), 190, 342, fill="#cfad78", width=10)
    draw.ellipse((1173, 465, 1273, 565), outline="#d9bc85", width=19)
    draw.rounded_rectangle((1185, 537, 1260, 592), 11, fill="#b89258")
    draw.ellipse((976, 566, 1476, 1066), fill="#a9794a")
    draw.ellipse((991, 574, 1461, 1044), fill="#d3ae72")
    draw.ellipse((1027, 610, 1425, 1008), fill="#f1deaa", outline="#806a52", width=8)
    for x, y in [(1226, 643), (1390, 808), (1226, 972), (1061, 808)]:
        draw.ellipse((x - 8, y - 8, x + 8, y + 8), fill="#6b4d41")
    draw.line((1226, 808, 1172, 707), fill="#53453d", width=14)
    draw.line((1226, 808, 1341, 761), fill="#795344", width=10)
    draw.ellipse((1215, 797, 1237, 819), fill="#514438")

    # Hand-drawn manuscript marks, with no borrowed score.
    draw.polygon([(1510, 613), (2070, 526), (2190, 980), (1580, 1072)], fill="#b78859")
    draw.polygon([(1479, 580), (2066, 498), (2159, 963), (1556, 1039)], fill="#edcf99")
    for start_y in (658, 841):
        for offset in range(0, 60, 14):
            draw.line((1571, start_y + offset, 2031, start_y + offset - 68),
                      fill="#957151", width=4)
    for x, y, stem in [(1635, 711, 66), (1735, 674, 63), (1870, 669, 77),
                       (1659, 888, 73), (1800, 872, 68), (1978, 832, 66)]:
        draw.ellipse((x - 17, y - 10, x + 16, y + 10), fill="#684938")
        draw.line((x + 15, y, x + 15, y - stem), fill="#684938", width=6)

    return art


if __name__ == "__main__":
    assets = Path(__file__).resolve().parents[3] / "frontend/public/blog-assets"
    picture = render()
    for width, height, suffix in [(1200, 675, ""), (640, 360, "-640")]:
        picture.resize((width, height), Image.Resampling.LANCZOS).save(
            assets / f"a-christmas-carol-movie-versions{suffix}.webp", quality=86, method=6
        )
