"""Show the four newest scheduled Instagram posts on the home page.
Usage: python3 tools/update_insta.py <folder of the beyond-the-consult repository>"""
import html, json, os, re, sys
from PIL import Image

queue = os.path.join(sys.argv[1], "social", "queue")
posts = []
for name in os.listdir(queue):
    d = os.path.join(queue, name)
    try:
        done = json.load(open(os.path.join(d, "posted.json")))
        link = done["permalink"]
        image = os.path.join(d, json.load(open(os.path.join(d, "post.json")))["images"][0])
        caption = open(os.path.join(d, "caption.txt"), encoding="utf8").read()
        m = re.fullmatch(r"https://www\.instagram\.com/p/([A-Za-z0-9_-]+)/", link)
        if m and os.path.isfile(image):
            posts.append((done["published_at"], m.group(1), link, image, caption))
    except (OSError, KeyError, ValueError, TypeError):
        continue
posts = sorted(posts, reverse=True)[:4]
if len(posts) < 4:
    sys.exit("Fewer than four published posts found; page left unchanged.")

items = []
for _, code, link, image, caption in posts:
    Image.open(image).convert("RGB").resize((540, 675), Image.LANCZOS).save(f"img/insta/{code}.jpg", quality=82, optimize=True)
    guide = "/"
    g = re.search(r"https://(?:urologypakistan\.pk|beyondtheconsultation\.com)/([a-z0-9/-]+\.html)", caption)
    if g and os.path.isfile(g.group(1)):
        guide = "/" + g.group(1) + ("#roman-urdu" if image.endswith("ur.jpg") else "")
    alt = html.escape(caption.strip().split("\n")[0][:120])
    items.append(f'<a data-guide="{guide}" href="{link}" target="_blank" rel="noopener">'
                 f'<img src="/img/insta/{code}.jpg" alt="{alt}" width="540" height="675" loading="lazy"></a>')

page = open("index.html", encoding="utf8").read()
page, n = re.subn(r'(<div class="insta">\n).*?(\n</div>)', lambda m: m.group(1) + "\n".join(items) + m.group(2), page, count=1, flags=re.S)
if n != 1:
    sys.exit("Instagram block not found in index.html")
open("index.html", "w", encoding="utf8").write(page)
keep = {p[1] + ".jpg" for p in posts}
for f in os.listdir("img/insta"):
    if f not in keep:
        os.remove(os.path.join("img/insta", f))
