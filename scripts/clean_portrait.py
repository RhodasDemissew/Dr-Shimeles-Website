from collections import deque
from pathlib import Path

from PIL import Image

root = Path(__file__).resolve().parents[1]
src = Image.open(root / "public/images/dr-shimelis.jpg").convert("RGBA")
w, h = src.size
px = src.load()


def luma(c):
    r, g, b, _a = c
    return 0.299 * r + 0.587 * g + 0.114 * b


def sat(c):
    r, g, b, _a = c
    return max(r, g, b) - min(r, g, b)


def is_studio(c):
    r, g, b, _a = c
    L = luma(c)
    S = sat(c)
    if r >= 248 and g >= 248 and b >= 248:
        return True
    if L >= 215 and S <= 45:
        return True
    if r >= 218 and g >= 226 and b >= 234 and L >= 218:
        return True
    return False


seen = [[False] * w for _ in range(h)]
queue = deque()


def seed(x, y):
    if not seen[y][x] and is_studio(px[x, y]):
        seen[y][x] = True
        queue.append((x, y))


for x in range(w):
    seed(x, 0)
    seed(x, h - 1)
for y in range(h):
    seed(0, y)
    seed(w - 1, y)

while queue:
    x, y = queue.popleft()
    r, g, b, _a = px[x, y]
    px[x, y] = (r, g, b, 0)
    for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
        if 0 <= nx < w and 0 <= ny < h:
            seed(nx, ny)

# Cap halo: grey band sitting on top of the blue cap (about the first 12px of the subject).
for y in range(0, 14):
    for x in range(w):
        r, g, b, a = px[x, y]
        if a == 0:
            continue
        if luma(px[x, y]) >= 125:
            px[x, y] = (r, g, b, 0)

# Two light-fringe erosions around the silhouette, stronger on the cap.
for _ in range(2):
    kill = []
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            near = False
            for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                if 0 <= nx < w and 0 <= ny < h and px[nx, ny][3] == 0:
                    near = True
                    break
            if not near:
                continue
            L = luma(px[x, y])
            if y < h * 0.36 and L >= 100:
                kill.append((x, y))
            elif L >= 160:
                kill.append((x, y))
    for x, y in kill:
        r, g, b, a = px[x, y]
        px[x, y] = (r, g, b, 0)

# Cut the last few rows so the white line under the hands is gone.
bottom = 0
for y in range(h):
    for x in range(w):
        if px[x, y][3] > 0:
            bottom = y
src = src.crop((0, 0, w, max(1, bottom - 7)))

out = root / "public/images/dr-shimelis.png"
src.save(out, "PNG")
print("saved", out, src.size)
