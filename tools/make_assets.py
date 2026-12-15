#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif (820x460) do ARA 817.

Desenha o camarim com a persona real da demo (Sofia Mata, semente
"aurora": pele #F0C8A0, coque roxo #6C4A8F, olhos #2E4A7A, roupa
#3E6B4F): espelho cercado de lâmpadas, mesa de maquiagem, perucas em
suportes e a ficha presa com alfinete. O GIF alterna as lâmpadas e
troca a expressão da Sofia no espelho.
"""
from PIL import Image, ImageDraw, ImageFont
import math, os

W, H = 820, 460
RAIZ = os.path.join(os.path.dirname(__file__), "..")
PELE = (240, 200, 160)
CABELO = (108, 74, 143)
OLHOS = (46, 74, 122)
ROUPA = (62, 107, 79)
EXPRESSOES = ["neutro", "feliz", "surpreso", "piscando"]


def fonte(tamanho, negrito=False):
    nomes = ["DejaVuSerif-Bold.ttf" if negrito else "DejaVuSerif.ttf",
             "DejaVuSans-Bold.ttf" if negrito else "DejaVuSans.ttf"]
    for nome in nomes:
        for base in ("/usr/share/fonts/truetype/dejavu/", "/usr/share/fonts/"):
            try:
                return ImageFont.truetype(base + nome, tamanho)
            except OSError:
                pass
    return ImageFont.load_default()


def avatar(d, cx, cy, escala, expressao):
    """Sofia Mata simplificada, centrada em (cx, cy)."""
    s = escala
    # fundo do espelho já desenhado; ombros/roupa
    d.polygon([(cx - 78 * s, cy + 118 * s), (cx - 58 * s, cy + 76 * s),
               (cx + 58 * s, cy + 76 * s), (cx + 78 * s, cy + 118 * s)], fill=ROUPA)
    d.rectangle([cx - 13 * s, cy + 52 * s, cx + 13 * s, cy + 84 * s], fill=PELE)
    # rosto quadrado arredondado
    d.rounded_rectangle([cx - 56 * s, cy - 62 * s, cx + 56 * s, cy + 62 * s],
                        radius=26 * s, fill=PELE)
    # coque + cabelo
    d.ellipse([cx - 20 * s, cy - 104 * s, cx + 20 * s, cy - 64 * s], fill=CABELO)
    d.pieslice([cx - 60 * s, cy - 78 * s, cx + 60 * s, cy + 26 * s], 180, 360, fill=CABELO)
    d.rectangle([cx - 60 * s, cy - 40 * s, cx - 50 * s, cy - 2 * s], fill=CABELO)
    d.rectangle([cx + 50 * s, cy - 40 * s, cx + 60 * s, cy - 2 * s], fill=CABELO)
    # chapéu da persona
    d.ellipse([cx - 80 * s, cy - 84 * s, cx + 80 * s, cy - 56 * s], fill=(138, 90, 43))
    d.pieslice([cx - 38 * s, cy - 118 * s, cx + 38 * s, cy - 52 * s], 180, 360, fill=(166, 106, 51))
    # bochechas
    for sinal in (-1, 1):
        bx = cx + sinal * 40 * s
        d.ellipse([bx - 11 * s, cy + 18 * s, bx + 11 * s, cy + 32 * s], fill=(232, 139, 122))
    # olhos por expressão
    for sinal in (-1, 1):
        ex = cx + sinal * 27 * s
        if expressao == "feliz" or (expressao == "piscando" and sinal < 0):
            d.arc([ex - 11 * s, cy - 6 * s, ex + 11 * s, cy + 14 * s], 200, 340,
                  fill=(58, 44, 28), width=max(2, int(4 * s)))
        else:
            r = 11 * s if expressao == "surpreso" else 9 * s
            d.ellipse([ex - r, cy - r, ex + r, cy + r * 1.15], fill=(255, 255, 255))
            d.ellipse([ex - 5 * s, cy - 4 * s, ex + 5 * s, cy + 6 * s], fill=OLHOS)
    # boca por expressão
    if expressao == "feliz":
        d.pieslice([cx - 22 * s, cy + 26 * s, cx + 22 * s, cy + 58 * s], 15, 165, fill=(122, 59, 46))
    elif expressao == "surpreso":
        d.ellipse([cx - 9 * s, cy + 34 * s, cx + 9 * s, cy + 56 * s], fill=(122, 59, 46))
    elif expressao == "piscando":
        d.arc([cx - 20 * s, cy + 22 * s, cx + 24 * s, cy + 52 * s], 20, 150,
              fill=(122, 59, 46), width=max(2, int(4 * s)))
    else:
        d.arc([cx - 17 * s, cy + 24 * s, cx + 17 * s, cy + 50 * s], 25, 155,
              fill=(122, 59, 46), width=max(2, int(4 * s)))


def cena(quadro=0, total=12):
    img = Image.new("RGB", (W, H), (61, 30, 51))
    d = ImageDraw.Draw(img, "RGBA")
    for x in range(0, W, 92):  # papel de parede listrado
        d.line([(x, 0), (x, H)], fill=(0, 0, 0, 36), width=3)
    d.text((W // 2, 22), "ARA 817 · Avatares", font=fonte(34, True),
           fill=(255, 217, 160), anchor="ma")
    d.text((W // 2, 64), "personagens e personas visuais consistentes",
           font=fonte(16), fill=(232, 201, 216), anchor="ma")

    expressao = EXPRESSOES[(quadro * len(EXPRESSOES)) // total]
    # Moldura do espelho.
    d.rounded_rectangle([52, 104, 356, 424], radius=24, fill=(107, 66, 38))
    d.rounded_rectangle([84, 136, 324, 392], radius=14, fill=(246, 198, 165))
    d.polygon([(84, 392), (200, 136), (262, 136), (150, 392)], fill=(255, 255, 255, 40))
    avatar(d, 204, 262, 1.0, expressao)
    # Lâmpadas ao redor (alternam no GIF).
    pontos = []
    for i in range(7):
        pontos.append((74 + i * 43.3, 120))
        pontos.append((74 + i * 43.3, 408))
    for i in range(1, 6):
        pontos.append((68, 140 + i * 41.6))
        pontos.append((340, 140 + i * 41.6))
    for i, (x, y) in enumerate(pontos):
        acesa = (i + quadro) % 2 == 0
        if acesa:
            d.ellipse([x - 17, y - 17, x + 17, y + 17], fill=(255, 205, 110, 70))
            d.ellipse([x - 10, y - 10, x + 10, y + 10], fill=(255, 224, 150))
        else:
            d.ellipse([x - 10, y - 10, x + 10, y + 10], fill=(196, 160, 110))

    # Mesa de maquiagem com potinhos das expressões.
    d.rounded_rectangle([392, 128, 786, 258], radius=12, fill=(122, 74, 42))
    d.rectangle([392, 240, 786, 258], fill=(61, 36, 16))
    d.text((414, 142), "semente da persona", font=fonte(14, True), fill=(255, 217, 160))
    d.rounded_rectangle([414, 164, 620, 202], radius=8, fill=(255, 247, 234))
    d.text((428, 172), "aurora", font=fonte(20), fill=(58, 44, 28))
    d.rounded_rectangle([632, 164, 764, 202], radius=8, fill=(201, 79, 124))
    d.text((698, 174), "sentar no camarim", font=fonte(12, True), fill=(255, 247, 234), anchor="ma")
    for i, nome in enumerate(EXPRESSOES):
        cx = 448 + i * 92
        sel = nome == expressao
        d.ellipse([cx - 34, 212, cx + 34, 252], fill=(255, 253, 246),
                  outline=(201, 79, 124) if sel else (160, 110, 70), width=4 if sel else 2)
        d.text((cx, 224), nome, font=fonte(13, sel), fill=(58, 44, 28), anchor="ma")

    # Ficha da persona com alfinete.
    ficha = Image.new("RGBA", (394, 118), (0, 0, 0, 0))
    fd = ImageDraw.Draw(ficha)
    fd.rectangle([4, 10, 390, 114], fill=(255, 247, 234, 255))
    fd.ellipse([187, 0, 207, 20], fill=(201, 79, 124, 255))
    fd.text((24, 18), "Sofia Mata", font=fonte(26, True), fill=(74, 35, 64))
    fd.text((24, 50), "engraçada · direta · acolhedora", font=fonte(15), fill=(122, 74, 94))
    fd.text((24, 74), "rosto quadrado · coque #6C4A8F · chapéu", font=fonte(14), fill=(58, 44, 28))
    fd.text((24, 94), "olhos #2E4A7A · roupa #3E6B4F", font=fonte(14), fill=(58, 44, 28))
    ficha = ficha.rotate(1.2, expand=True, resample=Image.BICUBIC)
    img.paste(ficha, (392, 266), ficha)
    d = ImageDraw.Draw(img, "RGBA")

    # Perucas em suportes.
    for i, (cor, nome) in enumerate([((176, 58, 46), "vermelha"), ((62, 107, 143), "azul"),
                                     ((217, 217, 217), "prata"), ((46, 125, 107), "verde")]):
        cx = 452 + i * 92
        d.ellipse([cx - 22, 392, cx + 22, 438], fill=(232, 205, 178))
        d.pieslice([cx - 25, 386, cx + 25, 434], 180, 360, fill=cor)
        d.rectangle([cx - 3, 438, cx + 3, 448], fill=(43, 26, 18))
        d.ellipse([cx - 20, 446, cx + 20, 454], fill=(43, 26, 18))
    d.text((W // 2, 440), "", font=fonte(12), fill=(201, 163, 184), anchor="ma")
    return img


def main():
    assets = os.path.join(RAIZ, "assets")
    os.makedirs(assets, exist_ok=True)
    cena(quadro=3).save(os.path.join(assets, "print.png"))
    quadros = [cena(q) for q in range(12)]
    quadros[0].save(os.path.join(assets, "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=150, loop=0)
    print("assets/print.png e assets/demo.gif gerados (820x460, 12 quadros)")


if __name__ == "__main__":
    main()
