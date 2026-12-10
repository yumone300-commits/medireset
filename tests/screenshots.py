import sys
from playwright.sync_api import sync_playwright
pages = sys.argv[1].split(",")
out = sys.argv[2]
with sync_playwright() as p:
    b = p.chromium.launch(**({"executable_path": __import__("os").environ["CHROME_PATH"]} if __import__("os").environ.get("CHROME_PATH") else {}))
    for name,w,h,mob in [("pc",1440,900,False),("mo",390,844,True)]:
        ctx = b.new_context(viewport={"width":w,"height":h}, is_mobile=mob, has_touch=mob, device_scale_factor=1)
        pg = ctx.new_page()
        errs=[]
        pg.on("console", lambda m: errs.append(m.text) if m.type=="error" else None)
        pg.on("pageerror", lambda e: errs.append(str(e)))
        for path in pages:
            pg.goto(__import__("os").environ.get("BASE_URL","http://localhost:3000")+path, wait_until="networkidle")
            # trigger reveal
            pg.evaluate("document.querySelectorAll('.reveal,.mask').forEach(e=>e.classList.add('is-in'))")
            pg.wait_for_timeout(1800)
            slug = path.strip("/").replace("/","_") or "home"
            pg.screenshot(path=f"{out}/{name}-{slug}.png", full_page=True)
            pg.screenshot(path=f"{out}/{name}-{slug}-fold.png", full_page=False)
        print(name, "errors:", errs)
        ctx.close()
    b.close()
