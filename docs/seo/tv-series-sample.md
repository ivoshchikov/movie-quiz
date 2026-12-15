# Public TV series sample

Verified on 15 December 2026. This is a fixed example for the category preview. It uses no question-bank record and stores no score.

## Source and reuse

- [ZDF, *Dinosaurierspuren in Deutschland*, 31 January 2022](https://schule.zdf.de/video/dinosaurierspuren-in-deutschland-creative-commons-clip-100). The [editorial team's upload](https://commons.wikimedia.org/wiki/File:Dinosaurierspuren_in_Deutschland.webm) also identifies *Terra X* and the related documentary.
- Required credit as printed by ZDF is **ZDF/TerraX/Andreas Sommer/Martin Schaaf/Jochen Schmidt**.
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) permits commercial redistribution and adaptation with attribution. ZDF asks for the [German legal code](https://creativecommons.org/licenses/by/4.0/legalcode.de), the CC BY icon, the source, creator names and a statement of changes. The example displays the icon alongside the expandable image credit and links both the deed and the legal code. No endorsement is implied.
- The [standard CC BY badge](https://licensebuttons.net/l/by/4.0/80x15.png) is stored unchanged at `frontend/public/quiz-previews/cc-by.png` under the [Creative Commons trademark policy](https://creativecommons.org/policies/). It identifies only the license of this still.

## Exact frame

The [ZDF download](https://nrodlzdf-a.akamaihd.net/none/zdf/22/01/220131_cc_dinosaurier_in_deutschland_tex/1/220131_cc_dinosaurier_in_deutschland_tex_3328k_p15v15.mp4) is 1280 × 720, 50 fps. Its SHA-256 is `972204b8837a046a3763b5dc5067955eed48c4686988c0f0851f015710d9bf86`.

A frame at 00:48.800 shows the animation of Wiehenvenator. The clip maps fossil finds in northern Germany. The full frame, including the broadcaster and programme marks, was scaled to 720 × 405 and encoded as WebP. The four series names start with the same word so the partial lettering is a clue. The alternate text identifies the animation and broadcaster without spelling out the answer.

```sh
ffmpeg -ss 48.8 -i source.mp4 -an -frames:v 1 -vf 'scale=720:-1:flags=lanczos' -c:v libwebp -quality 88 -compression_level 6 tv-series.webp
```

The published asset path is `frontend/public/quiz-previews/tv-series.webp` (16,732 bytes, SHA-256 `f1c8c8e1b926d80b1022e855beaf663f016ac23704f928f83472b93bf72be092`).
