# Paints the universe of the app, from the stars of question 1 to the sunrise of 1019. Needs numpy, scipy and Pillow.
# Run from this app's folder: python3 scripts/sky.py
#   www/img/space.webp   nebulas and the light of the sky, without stars     www/img/land.webp    mountains on a clear background
#   www/img/galaxy.webp  a spiral galaxy                                      www/img/planet.webp  a planet with rings
#   www/img/sky.webp     everything in one still picture, for phones without moving graphics and for the question cards
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
W, H = 3600, 900
rng = np.random.default_rng(7)
def noise(h, w, cell, oct=7, p=.5, sx=1):
    o = np.zeros((h, w), 'f4'); a = 1; t = 0
    for i in range(oct):
        c = cell / 2**i
        if c < 2: break
        g = rng.random((int(h / c) + 4, int(w / (c * sx)) + 4)); g = g.astype('f4')
        o += a * map_coordinates(g, np.meshgrid(np.arange(h) / c + 1, np.arange(w) / (c * sx) + 1, indexing='ij'), order=3 if c > 6 else 1, mode='wrap'); t += a; a *= p
    return o / t
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def key(stops, X): return np.stack([np.interp(X, [s[0] for s in stops], [s[1][i] for s in stops]) for i in range(3)], -1)[None]
bump = lambda c, w, X: np.exp(-((X - c) / w)**2)
def space(W, H):
    X = np.linspace(0, 1, W)[None, :]; Y = np.linspace(0, 1, H)[:, None]; yy, xx = np.mgrid[0:H, 0:W].astype('f4'); k = H / 900
    top = key([(0, (5, 4, 26)), (.2, (5, 7, 48)), (.45, (3, 14, 66)), (.65, (12, 26, 92)), (.82, (38, 44, 122)), (1, (58, 62, 148))], X[0])
    hor = key([(0, (30, 10, 62)), (.2, (22, 24, 96)), (.42, (10, 66, 128)), (.6, (58, 88, 160)), (.75, (206, 116, 138)), (.88, (255, 158, 104)), (1, (255, 200, 120))], X[0])
    g = ss(0, .74, Y)[..., None]**1.3; sky = top * (1 - g) + hor * g
    wx, wy = (noise(H, W, 430 * k, 5) - .5) * 620 * k, (noise(H, W, 430 * k, 5) - .5) * 520 * k
    wx2, wy2 = (noise(H, W, 130 * k, 5) - .5) * 190 * k, (noise(H, W, 130 * k, 5) - .5) * 190 * k
    def cloud(cell, lo, gain, pw):
        n = map_coordinates(noise(H, W, cell * k, 8, .56), [yy + wy + wy2, xx + wx + wx2], order=1, mode='reflect'); return np.clip((n - lo) * gain, 0, 1.6)**pw
    ridge = lambda cell: (1 - np.abs(map_coordinates(noise(H, W, cell * k, 7, .55), [yy + wy2 * 1.4, xx + wx2 * 1.4], order=1, mode='reflect') - .5) * 2)
    dust = np.clip(1.35 - 2.6 * np.clip(cloud(260, .42, 3.4, 1.2) - .25, 0, 1), .10, 1)
    fil = np.clip((ridge(170) - .86) * 7, 0, 1)**2
    low = 1 - ss(.50, .76, Y)
    add = np.zeros((H, W, 3))
    def glow(mask, rgb): add[...] += mask[..., None] * np.array(rgb)
    rose, blue, teal, gold, violet = (cloud(c, lo, 3.9, 1.7) for c, lo in ((380, .47), (330, .48), (360, .47), (300, .49), (420, .46)))
    glow(rose * (bump(.17, .13, X) * 1.25 + bump(.03, .05, X) * .5) * (.5 + .5 * low), (255, 58, 132))
    glow(violet * (bump(.25, .15, X) + bump(.06, .1, X)) * low, (132, 66, 255))
    glow(blue * (bump(.10, .10, X) * .9 + bump(.36, .13, X) * .8 + bump(.52, .1, X) * .4) * low, (44, 112, 255))
    glow(teal * (bump(.40, .14, X) * .9 + bump(.28, .05, X) * .6) * low, (30, 214, 214))
    glow(gold * (bump(.13, .07, X) * .8 + bump(.22, .05, X) * .5) * low, (255, 168, 84))
    glow(fil * (bump(.16, .13, X) * 1.0 + bump(.38, .14, X) * .55) * low * (.3 + rose + teal), (255, 196, 214))
    # the Milky Way, crossing from the nebulas to the night
    c = .30 + .20 * np.sin((X - .25) * 7.5); d = (Y - c) / .17; band = np.exp(-d**2) * ss(.20, .32, X) * (1 - ss(.56, .74, X))
    grain = noise(H, W, 90 * k, 7, .62); glow(band * np.clip(grain - .22, 0, 1) * 1.5, (120, 150, 235)); glow(np.exp(-(d / .42)**2) * band * np.clip(grain - .3, 0, 1) * 1.7, (255, 206, 196))
    dust = np.minimum(dust, 1 - band * np.clip((ridge(210) - .80) * 5, 0, .82))
    sky = sky + 255 * (1 - np.exp(-add * dust[..., None] / 200))
    # morning clouds, lit from below, and the sun behind the last mountain
    cl = np.clip((noise(H, W, 170 * k, 7, .54, 5) - .5) * 5.2, 0, 1) * ss(.60, .80, X) * np.exp(-((Y - .36) / .2)**2); lit = key([(.6, (214, 120, 170)), (.8, (255, 146, 138)), (1, (255, 206, 140))], X[0])
    sky = sky * (1 - .62 * cl[..., None]) + lit * .62 * cl[..., None]
    r = np.hypot((X - .955) * W, (Y - .60) * H) / k; sky += (np.exp(-r / 230) * 1.05 + np.exp(-(r / 34)**2) * 1.2)[..., None] * np.array([255, 216, 150])
    return np.clip(sky, 0, 255)
def galaxy(n=900):
    g = np.random.default_rng(3); y, x = (np.mgrid[0:n, 0:n] - n / 2) / (n / 2); r = np.hypot(x, y) + 1e-6; a = np.arctan2(y, x)
    tex = noise(n, n, 60, 7, .6); tex2 = noise(n, n, 120, 6, .55)
    sw = a + np.log(r + .03) * 3.1 + (tex2 - .5) * .9; arm = np.clip(.5 + .5 * np.cos(2 * sw), 0, 1)**2.2 + .35 * np.clip(.5 + .5 * np.cos(4 * sw + 1.2), 0, 1)**3
    fade = np.exp(-r * 2.5) * (1 - ss(.70, .97, r)); lane = np.clip(1 - .75 * np.clip(.5 + .5 * np.cos(2 * sw + 1.0), 0, 1)**6, .2, 1)
    body = arm * fade * (tex * 2.1)**1.6 * lane; core = np.exp(-(r / .11)**1.3)
    rgb = body[..., None] * (np.array([255, 190, 150]) * np.exp(-r * 4)[..., None] + np.array([120, 160, 255]) * (1 - np.exp(-r * 4))[..., None]) * 2.3 + core[..., None] * np.array([255, 226, 180]) * 1.25 + (np.exp(-r * 5.5) * (1 - ss(.7, .97, r)))[..., None] * np.array([190, 120, 200]) * .55
    pink = (g.random((n, n)) > .9990) * arm * fade * 3; rgb += gaussian_filter(pink, 2.4)[..., None] * 30 * np.array([255, 90, 150])
    st = (g.random((n, n)) > .985) * g.random((n, n))**3 * np.clip(arm, .15, 1) * fade * 2.4; rgb += (gaussian_filter(st, .7) * 3.2)[..., None] * np.array([215, 228, 255])
    return np.clip(255 * (1 - np.exp(-rgb / 190)), 0, 255)   # shown by adding its light
def planet(n=720):
    m = 2; N = n * m; y, x = (np.mgrid[0:N, 0:N] - N / 2) / (N / 2); R = .40; r = np.hypot(x, y); t = np.deg2rad(-22); u, v = x * np.cos(t) + y * np.sin(t), -x * np.sin(t) + y * np.cos(t)
    z = np.sqrt(np.clip(R * R - x * x - y * y, 0, None)); lx, ly, lz = .80, -.42, .42; dif = np.clip((x * lx + y * ly + z * lz) / R, 0, 1)
    tex = noise(N, N, 260 * m / 2, 6, .5, 3); q = v / R + .05 * u * u / R / R + (tex - .5) * .10
    b = .5 + .22 * np.sin(q * 13) + .14 * np.sin(q * 29 + 1) + .09 * np.sin(q * 53 + 2); col = np.array([92, 58, 148]) * (1 - b[..., None]) + np.array([255, 178, 158]) * b[..., None]
    rim = np.clip(1 - z / R, 0, 1)**3; rgb = col * (dif**.85)[..., None] * 1.12 + rim[..., None] * np.array([130, 170, 255]) * (dif**.5)[..., None] * .8; al = np.clip((R - r) * N / 2, 0, 1)
    e = np.hypot(u, v / .26); rn = np.clip((e - .50) / .42, 0, 1); dens = ((e > .50) & (e < .92)) * (.55 + .25 * np.sin(rn * 46) + .18 * np.sin(rn * 101 + 1)) * (1 - .9 * np.exp(-((rn - .58) / .025)**2)) * ss(.50, .56, e) * (1 - ss(.86, .92, e))
    rc = np.array([236, 200, 214]) * (.78 + .22 * np.cos(rn * 9))[..., None]; al_ = (x * lx + y * ly) / .9035; pe = np.abs(x * ly - y * lx) / .9035; shade = 1 - .72 * ss(0, .07, -v) * (1 - ss(R * .7, R, pe)) * ss(0, .1, -al_)
    def over(c, a, c2, a2): o = a2 + a * (1 - a2); return (c2 * a2[..., None] + c * (a * (1 - a2))[..., None]) / np.maximum(o, 1e-4)[..., None], o
    dens = np.clip(dens, 0, 1) * .85; back = dens * (v < 0); front = dens * (v >= 0); c, a = rc * shade[..., None], back; c, a = over(c, a, rgb, al); c, a = over(c, a, rc, front)
    glow = np.exp(-np.clip(r - R, 0, 1) / .035) * (1 - al) * np.clip((x * lx + y * ly) / np.maximum(r, .01), 0, 1) * .45; c, a = over(np.ones_like(c) * np.array([140, 170, 255]), glow, c, a)
    return Image.fromarray(np.dstack([np.clip(c, 0, 255), np.clip(a * 255, 0, 255)]).astype('uint8'), 'RGBA').resize((n, n), Image.LANCZOS)
LAKE = .775
def land():
    global rng; X = np.linspace(0, 1, W)[None, :]; rise = ss(.07, .24, X[0])
    hor = key([(0, (20, 8, 40)), (.2, (14, 28, 92)), (.42, (16, 70, 128)), (.6, (70, 96, 150)), (.75, (196, 120, 128)), (.88, (246, 160, 104)), (1, (255, 196, 120))], X[0])
    haze = hor * .72 + np.array([10, 18, 60]) * .28; deep = key([(0, (3, 4, 24)), (.5, (3, 12, 52)), (.75, (20, 20, 62)), (1, (44, 26, 66))], X[0]); img = np.zeros((H, W, 3)); al = np.zeros((H, W)); rows = np.arange(H)[:, None]
    for b, a, c, s, hz in [(.60, .16, 620, 3, .66), (.655, .12, 420, 11, .42), (.70, .085, 300, 21, .22), (.755, .06, 220, 33, .08)]:
        rng = np.random.default_rng(s); q = noise(4, W, c, 9, .5)[1]; q = 1 - np.abs(q - .5) * 2.6; yr = (b - a * (q - .5) * 2 + (1 - rise) * .5) * H
        rng = np.random.default_rng(s + 100); tex = noise(H, W, 90, 7, .6); sm = gaussian_filter(tex, 1.1); gx = np.gradient(sm, axis=1) * 30
        m = np.clip(rows - yr[None, :] + .5, 0, 1); d = np.clip((rows - yr[None, :]) / (H * .16), 0, 1); col = (deep * (1 - hz) + haze * hz) * (1 + np.clip(gx, -.5, .8) * (1 - .6 * d))[..., None]
        snow = np.clip((.20 - d) * 7, 0, 1) * np.clip((tex - .50) * 9, 0, 1) * (hz > .3) * .42; col = col * (1 - snow[..., None]) + (haze * .55 + np.array([120, 140, 190]) * .55) * snow[..., None]
        edge = np.exp(-((rows - yr[None, :]) / 2.2)**2) * m * hz * .55; col = col + edge[..., None] * haze * .9
        col = col * (1 - .8 * d * hz)[..., None] + (haze * 1.0) * (.8 * d * hz)[..., None] * .9
        img = img * (1 - m[..., None]) + col * m[..., None]; al = np.maximum(al, m)
    wl = int(H * LAKE); al[wl:] = 0; keep = al > 0; img[~keep] = 0
    return np.clip(img, 0, 255), al
if __name__ == '__main__':
    save = lambda a, f, **k: (a if isinstance(a, Image.Image) else Image.fromarray(a.astype('uint8'))).save('www/img/' + f, method=6, **k)
    sp = space(W, H); g = galaxy(); pl = planet(); im, al = land()
    sp2 = sp + np.random.default_rng(1).normal(0, 1.6, (H, W, 1)); save(Image.fromarray(np.clip(sp2, 0, 255).astype('uint8')).resize((2400, 600), Image.LANCZOS), 'space.webp', quality=86)
    save(Image.fromarray(g.astype('uint8')).resize((640, 640), Image.LANCZOS), 'galaxy.webp', quality=84); save(pl.resize((560, 560), Image.LANCZOS), 'planet.webp', quality=88)
    save(Image.fromarray(np.dstack([im, al * 255]).astype('uint8'), 'RGBA'), 'land.webp', quality=82)
    # the still picture
    r = np.random.default_rng(5); X = np.linspace(0, 1, W); vis = 1 - ss(.55, .88, X); st = np.zeros((H, W))
    for cnt, s, b in ((9000, 0, .6), (1500, .8, 3.6), (200, 1.5, 20)):
        l = np.zeros((H, W)); x = (r.random(cnt) * W).astype(int); y = (r.random(cnt)**1.2 * H * .74).astype(int); k = r.random(cnt) < vis[x]; l[y[k], x[k]] = (.3 + .7 * r.random(k.sum())) * b; st += gaussian_filter(l, s) if s else l
    full = sp + (st * 235)[..., None] * np.array([.95, .97, 1]) + (gaussian_filter(np.where(st > 1.2, st, 0), 5) * 600)[..., None] * np.array([.6, .8, 1]); full = np.clip(full, 0, 255)
    gi = Image.fromarray(g.astype('uint8')).resize((620, 620), Image.LANCZOS).rotate(18, Image.BICUBIC).resize((620, 400), Image.LANCZOS).rotate(24, Image.BICUBIC, expand=True); ga = np.asarray(gi).astype(float); gx, gy = 30, 20; hh, ww = ga.shape[:2]; full[gy:gy + hh, gx:gx + ww] = 255 - (255 - full[gy:gy + hh, gx:gx + ww]) * (255 - ga) / 255
    F = Image.fromarray(full.astype('uint8')); F.paste(pl.resize((330, 330), Image.LANCZOS), (1010, 60), pl.resize((330, 330), Image.LANCZOS)); full = np.asarray(F).astype(float)
    full = full * (1 - al[..., None]) + im * al[..., None]; wl = int(H * LAKE); dep = H - wl; rows = np.arange(dep); ref = gaussian_filter(full[np.clip(wl - 1 - (rows * 1.55).astype(int), 0, H - 1)], (2.2, .6, 0)); rp = noise(dep, W, 26, 4, .6, 7); off = (rp - .5) * (8 + rows[:, None] * .16) * 2.2
    ref = np.take_along_axis(ref, np.clip(np.arange(W)[None] + off, 0, W - 1).astype(int)[..., None].repeat(3, 2), 1) * (.74 + .44 * (rp - .5))[..., None] + np.array([0, 2, 9]); lk = ss(.16, .30, X)[None, :, None]; full[wl:] = np.where(True, full[wl:] * (1 - lk) + ref * lk, 0)
    save(np.clip(full, 0, 255), 'sky.webp', quality=86); Image.fromarray(np.clip(full, 0, 255).astype('uint8')).resize((1800, 450)).save('/tmp/full.png')
    bg = Image.new('RGB', (1500, 560), (5, 7, 48)); bg.paste(Image.open('www/img/galaxy.webp').resize((560, 560)), (0, 0)); p = Image.open('www/img/planet.webp').convert('RGBA'); bg.paste(p, (600, 0), p); bg.save('/tmp/sprites.png')
