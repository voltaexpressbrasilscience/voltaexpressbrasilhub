# Uso: python scripts/anonimizar_whatsapp.py assets/privado/negocios/mercado/mensagens-de-grupos assets/negocios/mercado/mensagens-de-grupos
"""Versões publicáveis dos prints de grupos de WhatsApp (coordenadas conferidas à mão, imagens de 591x1280).
Borra a linha do remetente (nome + telefone), os contatos dentro dos cartazes, as fotos de perfil e a lista de membros.
O texto das ofertas (rota, carga, carroceria, valor) fica legível."""
import sys, os
from PIL import Image, ImageFilter

SRC, DST = sys.argv[1], sys.argv[2]
os.makedirs(DST, exist_ok=True)
CAB = (160, 100, 570, 135)          # lista de membros no cabeçalho
AVATAR = (0, 140, 70, 1160)         # coluna das fotos de perfil


def linha(y):
    return (70, y - 16, 591, y + 14)


CAIXAS = {
    1: [linha(182), linha(423), linha(647), linha(960)],
    2: [linha(238), linha(326), linha(499), linha(671), linha(857), linha(910), linha(1065),
        (400, 345, 500, 425), (400, 515, 500, 600), (400, 688, 500, 770)],   # fotos nas mensagens de voz
    3: [linha(157), linha(501), (70, 1012, 445, 1056)],
    4: [(69, 245, 445, 282), linha(410)],
}


def borrar(im, caixa):
    reg = im.crop(caixa)
    pequeno = reg.resize((max(1, reg.width // 12), max(1, reg.height // 12)))
    im.paste(pequeno.resize(reg.size, Image.NEAREST).filter(ImageFilter.GaussianBlur(3)), caixa)


for i, caixas in CAIXAS.items():
    p = os.path.join(SRC, f'grupo-whatsapp-message-{i}.jpeg')
    im = Image.open(p).convert('RGB')
    for c in [CAB, AVATAR, *caixas]:
        borrar(im, c)
    im.save(os.path.join(DST, f'grupo-whatsapp-mensagens-{i}-anonimizado.jpg'), quality=85)
    print(i, len(caixas) + 2, 'áreas borradas')
