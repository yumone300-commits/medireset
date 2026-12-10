import re, json, urllib.request, html
from html.parser import HTMLParser
from playwright.sync_api import sync_playwright
import os
B=os.environ.get("BASE_URL","http://localhost:3000")
def get(u):
    try:
        r=urllib.request.urlopen(B+u); return r.status, r.read().decode()
    except urllib.error.HTTPError as e: return e.code, ""
_, sm = get("/sitemap.xml")
urls=[re.sub(r"https://www\.medireset\.co\.kr","",u) or "/" for u in re.findall(r"<loc>(.*?)</loc>", sm)]
print("sitemap urls:", len(urls))
titles={}; problems=[]; links=set()
for u in urls:
    st, h = get(u)
    if st!=200: problems.append((u,"status",st)); continue
    t=re.search(r"<title>(.*?)</title>",h); d=re.search(r'<meta name="description" content="(.*?)"',h); c=re.search(r'<link rel="canonical" href="(.*?)"',h)
    og=re.search(r'property="og:title"',h)
    h1=len(re.findall(r"<h1[\s>]",h))
    if not t: problems.append((u,"no title"))
    else: titles.setdefault(html.unescape(t.group(1)),[]).append(u)
    if not d: problems.append((u,"no desc"))
    if not c: problems.append((u,"no canonical"))
    if not og: problems.append((u,"no og"))
    if h1!=1: problems.append((u,"h1 count",h1))
    for blk in re.findall(r'<script type="application/ld\+json">(.*?)</script>',h,re.S):
        try: json.loads(blk)
        except Exception as e: problems.append((u,"bad jsonld"))
    for img in re.findall(r"<img[^>]*>",h):
        if "alt=" not in img: problems.append((u,"img no alt"))
    for l in re.findall(r'href="(/[^"#?]*)',h):
        if not l.startswith("/_next"): links.add(l)
dups={k:v for k,v in titles.items() if len(v)>1}
print("duplicate titles:", dups)
print("problems:", problems)
bad=[(l,get(l)[0]) for l in sorted(links) if get(l)[0]!=200]
print("internal links checked:", len(links), "broken:", bad)
st,r=get("/robots.txt"); print("robots:\n"+r[:400])
st,l=get("/llms.txt"); print("llms.txt", st, len(l))
st,h=get("/services/ai-marketing"); print("services/ai-marketing canonical:", re.search(r'<link rel="canonical" href="(.*?)"',h).group(1))
st,h=get("/"); print("home ld types:", re.findall(r'"@type":"(Organization|WebSite|FAQPage)"',h))
