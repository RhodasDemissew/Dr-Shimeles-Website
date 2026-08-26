from collections import deque
from pathlib import Path

from PIL import Image

root = Path(__file__).resolve().parents[1]
source = Path(
    r"C:\Users\rhoda\.cursor\projects\c-Users-rhoda-OneDrive-Desktop-Dr-Shimeles-Website"
    r"\assets\c__Users_rhoda_AppData_Roaming_Cursor_User_workspaceStorage_"
    r"ee5a855fc8218b21edc557b462cc2036_images_DR_shiemles_2-d86bc512-ce27-4bde-8848-0a1636a25c5c.png"
)

src = Image.open(source).convert("RGBA")
src.save(root / "public/images/dr-shimelis-source.png")
w, h = src.size
px = src.load()
studio = (232, 236, 245)


def luma(c):
    r, g, b, _a = c
    return 0.299 * r + 0.587 * g + 0.114 * b


def sat(c):
    r, g, b, _a = c
    return max(r, g, b) - min(r, g, b)


def dist_studio(c):
    r, g, b, _a = c
    return ((r - studio[0]) ** 2 + (g - studio[1]) ** 2 + (b - studio[2]) ** 2) ** 0.5


def is_studio(c):
    if dist_studio(c) < 36:
        return True
    if luma(c) >= 210 and sat(c) <= 28:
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

# One conservative fringe pass so leftover pale pixels do not halo on dark green.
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
        if near and (dist_studio(px[x, y]) < 48 or luma(px[x, y]) >= 198):
            kill.append((x, y))
for x, y in kill:
    r, g, b, a = px[x, y]
    px[x, y] = (r, g, b, 0)

bbox = src.getbbox()
if bbox:
    src = src.crop(bbox)

out = root / "public/images/dr-shimelis.png"
src.save(out, "PNG")
print("saved", out, src.size)
print("face", src.getpixel((src.width // 2, src.height // 2)))
print("top-center", src.getpixel((src.width // 2, 8)))
