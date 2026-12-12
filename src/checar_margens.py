from PIL import Image, ImageChops
import glob

LIMITE = 0.01  # só avisa se a margem passar de 1% da largura/altura

arquivos = sorted(
    glob.glob("**/*.png", recursive=True)
    + glob.glob("**/*.webp", recursive=True)
)

for f in arquivos:
    try:
        im = Image.open(f).convert("RGBA")
    except Exception as e:
        print(f, "-> erro ao abrir:", e)
        continue

    w, h = im.size

    # 1) margem transparente
    alpha_bbox = im.getchannel("A").getbbox()

    # 2) margem de cor sólida (compara tudo com a cor do canto superior esquerdo)
    fundo = Image.new("RGBA", im.size, im.getpixel((0, 0)))
    diff = ImageChops.difference(im, fundo).convert("L").point(
        lambda p: 255 if p > 12 else 0
    )
    cor_bbox = diff.getbbox()

    for nome, bbox in (("transparente", alpha_bbox), ("cor sólida", cor_bbox)):
        if not bbox:
            continue
        esq, topo, dir_, base = bbox
        m = (esq, topo, w - dir_, h - base)  # margens: esq, topo, dir, base
        if m[0] > w * LIMITE or m[2] > w * LIMITE or m[1] > h * LIMITE or m[3] > h * LIMITE:
            print(f"{f}\n   margem {nome} (esq/topo/dir/base px): {m}  | imagem {w}x{h}")