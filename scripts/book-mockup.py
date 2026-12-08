"""
Põe uma capa de verdade (exportada do Figma) num livro de capa dura, para
mostrar material impresso no site (ex.: o guia de História da Arte, no
BenefitCarousel). A base é o caderno 3D dos objetos de In Company
(objeto-oficina-caderno.webp): a frente é alargada até a proporção da capa
(lombada, cantos e páginas ficam como estão), a capa entra em perspectiva
nas bordas da frente e recebe a luz do próprio render. Lombada e contracapa
ficam no grafite do fundo da capa; as páginas, em papel creme.

A capa deve ter proporção 4:5 (o primeiro slice de um post carrossel).

Uso (precisa de Pillow e NumPy):
    python3 scripts/book-mockup.py capa.png saida.png
    cwebp -q 85 -alpha_q 100 -resize 0 600 saida.png -o public/images/.../livro.webp
"""
import os
import sys
from PIL import Image, ImageFilter
import numpy as np

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'images', 'in-company', 'objeto-oficina-caderno.webp')
COVER = sys.argv[1]
OUT = sys.argv[2]

base = np.array(Image.open(BASE).convert('RGBA')).astype(float)
H, W = base.shape[:2]

# 1) Alarga só a frente do caderno (colunas 56 a 536): lombada, cantos
#    arredondados e o bloco de páginas ficam como estão.
L0, L1 = 56, 536
F = 1.24
mid_w = round((L1 - L0) * F)
left = base[:, :L0]
mid = np.array(Image.fromarray(base[:, L0:L1].astype(np.uint8), 'RGBA').resize((mid_w, H), Image.LANCZOS)).astype(float)
right = base[:, L1:]
book = np.concatenate([left, mid, right], axis=1)
H, W = book.shape[:2]
alpha = book[..., 3]
lum = book[..., :3].mean(2)

# Borda direita da frente: a linha escura antes do bloco de páginas.
RIGHT = L1 + (562 - L1) + (mid_w - (L1 - L0))  # coluna 562 original
LEFT = 48  # vinco da lombada

# 2) Bordas de cima e de baixo da frente (retas, em perspectiva leve).
xs = np.arange(LEFT + 20, RIGHT - 40, 4)
tops, bots = [], []
for x in xs:
    col = np.where(alpha[:, x] > 128)[0]
    tops.append(col.min()); bots.append(col.max())
pt = np.polyfit(xs, tops, 1); pb = np.polyfit(xs, bots, 1)
TL = (LEFT, np.polyval(pt, LEFT)); TR = (RIGHT, np.polyval(pt, RIGHT))
BL = (LEFT, np.polyval(pb, LEFT)); BR = (RIGHT, np.polyval(pb, RIGHT))
print('quad', TL, TR, BL, BR, 'size', W, H)

# 3) Luz do próprio render: luminância do kraft, com a etiqueta laranja
#    trocada por um ajuste suave da luz em volta.
lab_x0 = L0 + round((100 - L0) * F); lab_x1 = L0 + round((510 - L0) * F)
yy, xx = np.mgrid[0:H, 0:W]
face = (alpha > 128) & (xx > LEFT) & (xx < RIGHT)
label = (xx >= lab_x0) & (xx <= lab_x1) & (yy >= 325) & (yy <= 575)
fitm = face & ~label & (xx > LEFT + 15) & (xx < RIGHT - 15)
A = np.stack([np.ones(fitm.sum()), xx[fitm], yy[fitm], xx[fitm]**2, yy[fitm]**2, xx[fitm]*yy[fitm]], 1)
coef, *_ = np.linalg.lstsq(A, lum[fitm], rcond=None)
poly = coef[0] + coef[1]*xx + coef[2]*yy + coef[3]*xx**2 + coef[4]*yy**2 + coef[5]*xx*yy
lum_f = np.where(label, poly, lum)
lum_b = np.array(Image.fromarray(np.clip(lum_f, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3))).astype(float)
REF = np.median(lum[fitm])
S = lum_b / REF

# 4) Capa em perspectiva dentro da frente (mapeamento inverso + bilinear).
cov = np.array(Image.open(COVER).convert('RGB')).astype(float)
ch, cw = cov.shape[:2]
def homography(src, dst):
    M = []
    for (x, y), (u, v) in zip(src, dst):
        M.append([x, y, 1, 0, 0, 0, -u*x, -u*y, -u])
        M.append([0, 0, 0, x, y, 1, -v*x, -v*y, -v])
    _, _, Vt = np.linalg.svd(np.array(M)); return Vt[-1].reshape(3, 3)
Hm = homography([TL, TR, BR, BL], [(0, 0), (cw - 1, 0), (cw - 1, ch - 1), (0, ch - 1)])
pts = np.stack([xx.ravel(), yy.ravel(), np.ones(xx.size)])
uv = Hm @ pts; u = (uv[0] / uv[2]).reshape(H, W); v = (uv[1] / uv[2]).reshape(H, W)
uc = np.clip(u, 0, cw - 1.001); vc = np.clip(v, 0, ch - 1.001)
u0 = uc.astype(int); v0 = vc.astype(int); du = (uc - u0)[..., None]; dv = (vc - v0)[..., None]
samp = (cov[v0, u0] * (1 - du) * (1 - dv) + cov[v0, u0 + 1] * du * (1 - dv)
        + cov[v0 + 1, u0] * (1 - du) * dv + cov[v0 + 1, u0 + 1] * du * dv)

def shade(c, s):
    s = s[..., None]
    return c * np.minimum(s, 1) + np.maximum(s - 1, 0) * 140

out = book.copy()
# Frente: capa iluminada pela luz do render.
out[..., :3] = np.where(face[..., None], shade(samp, S), out[..., :3])
# Lombada, borda da frente e contracapa: o grafite do fundo da capa.
cl = cov.mean(2)
dark = np.median(cov[cl < 70], axis=0)
delta = mid_w - (L1 - L0)
PAGES0, PAGES1 = 566 + delta, 597 + delta  # bloco de páginas (colunas originais)
nonface = (alpha > 0) & ~face
warm = book[..., 0] - book[..., 2]
pages = nonface & (xx >= PAGES0) & (xx < PAGES1) & (lum > 150) & (warm < 48)
board = nonface & ~pages
out[..., :3] = np.where(board[..., None], shade(np.broadcast_to(dark, out[..., :3].shape), S), out[..., :3])
pl = lum[..., None] / 215
out[..., :3] = np.where(pages[..., None], np.array([244, 238, 226]) * pl, out[..., :3])
print('dark', dark)

img = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), 'RGBA')
img.save(OUT)
