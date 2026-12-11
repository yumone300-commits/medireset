"""메디리셋 인사이트 이미지 생성기 (대표 이미지 + 정보형 도식).
usage: python3 -I insight_images.py <public_dir> [slug ...]
  slug 를 주면 그 글의 이미지만 다시 만듭니다(이미 있는 다른 글 이미지는 건드리지 않음).
  한글 폰트는 아래 후보 경로에서 찾고, 없으면 INSIGHT_FONT_DIR 환경변수 경로를 씁니다.
"""
import os, sys
from PIL import Image, ImageDraw, ImageFont

OUT = os.path.join(sys.argv[1], "images", "insight")
ONLY = set(sys.argv[2:])
FONT_DIRS = [d for d in [os.environ.get("INSIGHT_FONT_DIR", ""), "/usr/share/fonts/opentype/noto/", "/usr/share/fonts/truetype/noto/", "/usr/share/fonts/pickle-hwp/"] if d]
CH = (37, 37, 37); RED = (229, 28, 50); MUTE = (110, 110, 110); LINE = (226, 226, 226)
PAPER = (242, 242, 242); WHITE = (255, 255, 255); PINK = (253, 236, 238)
_cache = {}
WEIGHT = {"black": "Black", "bold": "Bold", "reg": "Regular", "med": "Medium"}

def _font_file(w):
    """가중치별 한글 폰트 파일을 후보 경로에서 찾습니다. (CJK ttc → NotoSansKR otf → 일반 otf)"""
    name = WEIGHT[w]
    cands = [f"NotoSansCJK-{name}.ttc", f"NotoSansCJKkr-{name}.otf", f"NotoSansKR-{name}.otf", f"NotoSerifCJKkr-{name}.otf"]
    for d in FONT_DIRS:
        for c in cands:
            p = os.path.join(d, c)
            if os.path.exists(p): return p
    for d in FONT_DIRS:
        for c in ["NotoSansCJK-Bold.ttc", "NotoSansKR-Bold.otf", "NotoSansCJKkr-Regular.otf", "NotoSansKR-Regular.otf"]:
            p = os.path.join(d, c)
            if os.path.exists(p): return p
    raise SystemExit("한글 폰트를 찾지 못했습니다. INSIGHT_FONT_DIR 로 폰트 폴더를 지정하세요.")

def F(w, s):
    k = (w, s)
    if k not in _cache:
        path = _font_file(w)
        if path.endswith(".ttc"):
            for i in range(10):
                f = ImageFont.truetype(path, s, index=i)
                if "KR" in f.getname()[0]: _cache[k] = f; break
        else:
            _cache[k] = ImageFont.truetype(path, s)
    return _cache[k]

def wrap(d, text, font, width):
    if "\n" in text: return [l for part in text.split("\n") for l in wrap(d, part, font, width)]
    lines, cur = [], ""
    for word in text.split(" "):
        t = (cur + " " + word).strip()
        if d.textlength(t, font=font) <= width: cur = t
        else:
            if cur: lines.append(cur)
            while d.textlength(word, font=font) > width:  # 긴 단어 강제 분리
                for j in range(len(word), 0, -1):
                    if d.textlength(word[:j], font=font) <= width: lines.append(word[:j]); word = word[j:]; break
            cur = word
    if cur: lines.append(cur)
    return lines

def text_block(d, xy, text, font, width, fill, gap=1.45):
    x, y = xy
    for ln in wrap(d, text, font, width):
        d.text((x, y), ln, font=font, fill=fill); y += int(font.size * gap)
    return y

def h_text(d, text, font, width, gap=1.45):
    return len(wrap(d, text, font, width)) * int(font.size * gap)

def canvas(w, h, bg=WHITE):
    im = Image.new("RGB", (w, h), bg); return im, ImageDraw.Draw(im)

def header(d, W, title, eyebrow="MEDIRESET INSIGHT"):
    d.rectangle([0, 0, W, 12], fill=RED)
    d.text((64, 64), eyebrow, font=F("bold", 26), fill=RED)
    return text_block(d, (64, 108), title, F("black", 50), W - 128, CH, 1.35) + 24

def footer(d, W, H):
    d.line([64, H - 84, W - 64, H - 84], fill=LINE, width=2)
    d.text((64, H - 62), "MEDI", font=F("black", 26), fill=CH)
    w = d.textlength("MEDI", font=F("black", 26)); d.text((64 + w, H - 62), "RESET.", font=F("black", 26), fill=RED)
    d.text((W - 64, H - 58), "www.medireset.co.kr", font=F("reg", 24), fill=MUTE, anchor="ra")

def save(im, slug, name):
    if ONLY and slug not in ONLY: return
    os.makedirs(os.path.join(OUT, slug), exist_ok=True)
    p = os.path.join(OUT, slug, name + ".png"); im.save(p, optimize=True); print(p, im.size)

# ---------------- templates ----------------
def cover(slug, category, title, sub, motif):
    W, H = 1200, 630; im, d = canvas(W, H)
    d.rectangle([0, 0, W, 12], fill=RED)
    d.rectangle([760, 12, W, H], fill=PAPER)
    motif(d)
    d.text((72, 78), category, font=F("bold", 30), fill=RED)
    y = text_block(d, (72, 130), title, F("black", 58), 640, CH, 1.3)
    text_block(d, (72, y + 18), sub, F("reg", 28), 640, MUTE, 1.5)
    d.text((72, H - 78), "MEDI", font=F("black", 30), fill=CH)
    w = d.textlength("MEDI", font=F("black", 30)); d.text((72 + w, H - 78), "RESET.", font=F("black", 30), fill=RED)
    d.text((72 + w + d.textlength("RESET.", font=F("black", 30)) + 16, H - 72), "병원 마케팅 인사이트", font=F("reg", 24), fill=MUTE)
    save(im, slug, "cover")

def steps(slug, name, title, items):
    W = 1080; tmp = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    bw = W - 128 - 110
    rows = [max(96, 26 + h_text(tmp, t, F("bold", 36), bw, 1.3) + h_text(tmp, s, F("reg", 30), bw, 1.45) + 22) for t, s in items]
    th = h_text(tmp, title, F("black", 50), W - 128, 1.35)
    H = 108 + th + 40 + sum(rows) + 18 * len(rows) + 120
    im, d = canvas(W, H); y = header(d, W, title) + 16
    for i, ((t, s), rh) in enumerate(zip(items, rows)):
        d.rounded_rectangle([64, y, W - 64, y + rh], radius=18, fill=PAPER)
        d.ellipse([88, y + 22, 88 + 64, y + 86], fill=RED)
        d.text((120, y + 54), str(i + 1), font=F("black", 34), fill=WHITE, anchor="mm")
        yy = text_block(d, (174, y + 22), t, F("bold", 36), bw, CH, 1.3)
        text_block(d, (174, yy + 4), s, F("reg", 30), bw, MUTE, 1.45)
        y += rh + 18
    footer(d, W, H); save(im, slug, name)

def compare(slug, name, title, lt, litems, rt, ritems, lgood=False):
    W = 1080; tmp = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    cw = (W - 128 - 24) // 2; iw = cw - 72
    def col_h(items): return 96 + sum(h_text(tmp, it, F("med", 30), iw, 1.4) + 22 for it in items) + 16
    th = h_text(tmp, title, F("black", 50), W - 128, 1.35)
    ch = max(col_h(litems), col_h(ritems))
    H = 108 + th + 40 + ch + 130
    im, d = canvas(W, H); y = header(d, W, title) + 16
    for k, (x, head, items, good) in enumerate([(64, lt, litems, lgood), (64 + cw + 24, rt, ritems, not lgood)]):
        fill = PINK if good else PAPER; col = RED if good else CH
        d.rounded_rectangle([x, y, x + cw, y + ch], radius=18, fill=fill)
        d.text((x + 32, y + 28), head, font=F("black", 36), fill=col)
        yy = y + 96
        for it in items:
            mark = "✓" if good else "·"
            if good: d.text((x + 32, yy - 2), "✓", font=F("black", 30), fill=RED)
            else: d.ellipse([x + 38, yy + 16, x + 50, yy + 28], fill=MUTE)
            yy = text_block(d, (x + 72, yy), it, F("med", 30), iw, CH, 1.4) + 22
    footer(d, W, H); save(im, slug, name)

def split(slug, name, title, lt, litems, rt, ritems):
    """우열 없이 두 갈래로 나눠 보여주는 2단 도식."""
    W = 1080; tmp = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    cw = (W - 128 - 24) // 2; iw = cw - 72
    def col_h(items): return 96 + sum(h_text(tmp, it, F("med", 30), iw, 1.4) + 22 for it in items) + 20
    th = h_text(tmp, title, F("black", 50), W - 128, 1.35)
    ch = max(col_h(litems), col_h(ritems))
    H = 108 + th + 40 + ch + 130
    im, d = canvas(W, H); y = header(d, W, title) + 16
    for x, head, items in [(64, lt, litems), (64 + cw + 24, rt, ritems)]:
        d.rounded_rectangle([x, y, x + cw, y + ch], radius=18, fill=PAPER)
        d.text((x + 32, y + 28), head, font=F("black", 36), fill=RED)
        d.rectangle([x + 32, y + 84, x + 112, y + 88], fill=RED)
        yy = y + 108
        for it in items:
            d.ellipse([x + 38, yy + 16, x + 50, yy + 28], fill=MUTE)
            yy = text_block(d, (x + 72, yy), it, F("med", 30), iw, CH, 1.4) + 22
    footer(d, W, H); save(im, slug, name)

def flow(slug, name, title, center, nodes, goal):
    W = 1080; tmp = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    th = h_text(tmp, title, F("black", 50), W - 128, 1.35)
    H = 108 + th + 40 + 150 + 60 + 2 * 150 + 40 + 60 + 140 + 130
    im, d = canvas(W, H); y = header(d, W, title) + 16
    d.rounded_rectangle([64, y, W - 64, y + 150], radius=18, fill=CH)
    d.text((W / 2, y + 48), "대표 진료 메시지", font=F("bold", 28), fill=(200, 200, 200), anchor="mm")
    d.text((W / 2, y + 102), center, font=F("black", 40), fill=WHITE, anchor="mm")
    y += 150
    gx = [64 + i * ((W - 128 - 24) // 2 + 24) for i in range(2)]; gw = (W - 128 - 24) // 2
    d.line([W / 2, y, W / 2, y + 60], fill=RED, width=4); y += 60
    for r in range(2):
        for c in range(2):
            t, s = nodes[r * 2 + c]; x = gx[c]
            d.rounded_rectangle([x, y, x + gw, y + 130], radius=18, fill=PAPER)
            d.text((x + 32, y + 26), t, font=F("black", 34), fill=CH)
            d.text((x + 32, y + 78), s, font=F("reg", 27), fill=MUTE)
        y += 150
    y += 20
    d.line([W / 2, y - 20, W / 2, y + 40], fill=RED, width=4)
    d.polygon([(W / 2 - 14, y + 34), (W / 2 + 14, y + 34), (W / 2, y + 56)], fill=RED); y += 60
    d.rounded_rectangle([64, y, W - 64, y + 120], radius=18, fill=RED)
    d.text((W / 2, y + 60), goal, font=F("black", 40), fill=WHITE, anchor="mm")
    footer(d, W, H); save(im, slug, name)

def checklist(slug, name, title, groups, note=None):
    W = 1080; tmp = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    iw = W - 128 - 120
    def gh(items): return 70 + sum(h_text(tmp, it, F("med", 30), iw, 1.38) + 16 for it in items) + 20
    th = h_text(tmp, title, F("black", 50), W - 128, 1.35)
    H = 108 + th + 30 + sum(gh(it) + 18 for _, it in groups) + (90 if note else 0) + 120
    im, d = canvas(W, H); y = header(d, W, title) + 10
    n = 1
    for g, items in groups:
        h = gh(items)
        d.rounded_rectangle([64, y, W - 64, y + h], radius=18, fill=PAPER)
        d.text((96, y + 22), g, font=F("black", 32), fill=RED)
        yy = y + 74
        for it in items:
            d.rounded_rectangle([96, yy + 4, 132, yy + 40], radius=6, outline=CH, width=3)
            d.text((152, yy), f"{n:02d}", font=F("bold", 26), fill=MUTE)
            yy = text_block(d, (200, yy - 2), it, F("med", 30), iw - 40, CH, 1.38) + 16; n += 1
        y += h + 18
    if note:
        d.text((64, y + 16), note, font=F("bold", 30), fill=CH)
    footer(d, W, H); save(im, slug, name)

def table(slug, name, title, cols, rows, example):
    W = 1080; tmp = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    th = h_text(tmp, title, F("black", 50), W - 128, 1.35)
    cw = (W - 128) // len(cols); rh = 64
    H = 108 + th + 40 + 84 + rh * len(rows) + 60 + 150 + 120
    im, d = canvas(W, H); y = header(d, W, title) + 16
    for i, c in enumerate(cols):
        x = 64 + i * cw
        d.rectangle([x + (0 if i == 0 else 6), y, x + cw - (0 if i == len(cols) - 1 else 6), y + 76], fill=CH if i else RED)
        d.text((x + cw / 2, y + 38), c, font=F("black", 34), fill=WHITE, anchor="mm")
    y += 84
    for r, row in enumerate(rows):
        for i, cell in enumerate(row):
            d.text((64 + i * cw + cw / 2, y + rh / 2), cell, font=F("med", 30), fill=CH, anchor="mm")
        d.line([64, y + rh, W - 64, y + rh], fill=LINE, width=2); y += rh
    y += 40
    d.rounded_rectangle([64, y, W - 64, y + 150], radius=18, fill=PINK)
    d.text((96, y + 26), "조합 예시", font=F("bold", 28), fill=RED)
    d.text((96, y + 76), example, font=F("black", 36), fill=CH)
    footer(d, W, H); save(im, slug, name)

# ---------------- cover motifs (오른쪽 패널) ----------------
def m_chat(d):
    d.rounded_rectangle([810, 150, 1130, 240], radius=24, fill=WHITE); d.text((840, 178), "근처 한의원 추천해줘", font=F("med", 28), fill=CH)
    d.rounded_rectangle([830, 270, 1150, 430], radius=24, fill=CH)
    for i, w in enumerate([240, 200, 260]): d.rounded_rectangle([860, 302 + i * 38, 860 + w, 318 + i * 38], radius=8, fill=(90, 90, 90))
    d.rounded_rectangle([860, 302, 990, 318], radius=8, fill=RED)
    d.text((970, 470), "AI", font=F("black", 72), fill=RED, anchor="mm")

def m_hub(d):
    cx, cy = 960, 315
    for (a, b), lab in zip([(850, 190), (1080, 190), (850, 440), (1080, 440)], ["플레이스", "블로그", "홈페이지", "AI"]):
        d.line([cx, cy, a, b], fill=(190, 190, 190), width=4); d.ellipse([a - 52, b - 52, a + 52, b + 52], fill=WHITE, outline=CH, width=4)
        d.text((a, b), lab, font=F("bold", 22 if len(lab) > 2 else 28), fill=CH, anchor="mm")
    d.ellipse([cx - 70, cy - 70, cx + 70, cy + 70], fill=RED); d.text((cx, cy), "한의원", font=F("black", 32), fill=WHITE, anchor="mm")

def m_funnel(d):
    ws = [320, 260, 200, 140]
    for i, w in enumerate(ws):
        y = 140 + i * 92; d.rounded_rectangle([960 - w / 2, y, 960 + w / 2, y + 72], radius=14, fill=RED if i == 3 else CH)
        d.text((960, y + 36), ["증상 검색", "정보 확인", "병원 비교", "예약"][i], font=F("bold", 28), fill=WHITE, anchor="mm")

def m_check(d):
    for i in range(5):
        y = 140 + i * 74; d.rounded_rectangle([830, y, 870, y + 40], radius=8, fill=RED if i < 3 else WHITE, outline=RED, width=4)
        if i < 3: d.text((850, y + 20), "✓", font=F("black", 28), fill=WHITE, anchor="mm")
        d.rounded_rectangle([892, y + 12, 892 + [220, 180, 240, 160, 200][i], y + 30], radius=8, fill=WHITE if i >= 3 else (210, 210, 210))
    d.text((960, 545), "15", font=F("black", 64), fill=RED, anchor="mm")

def m_question(d):
    d.text((960, 300), "?", font=F("black", 260), fill=RED, anchor="mm")
    d.text((960, 500), "7 QUESTIONS", font=F("black", 34), fill=CH, anchor="mm")

def m_skin(d):
    for y, t, s in [(150, "질환 진료", "여드름·탈모·두드러기"), (272, "미용 시술", "레이저·리프팅·보톡스")]:
        d.rounded_rectangle([810, y, 1150, y + 104], radius=20, fill=WHITE, outline=LINE, width=3)
        d.text((840, y + 22), t, font=F("bold", 28), fill=CH)
        d.text((840, y + 64), s, font=F("med", 22), fill=MUTE)
    d.text((980, 440), "질문이 다르면", font=F("bold", 26), fill=MUTE, anchor="mm")
    d.text((980, 500), "페이지도 다르게", font=F("black", 36), fill=RED, anchor="mm")

def m_code(d):
    d.rounded_rectangle([810, 140, 1150, 480], radius=18, fill=WHITE, outline=LINE, width=3)
    d.rectangle([814, 146, 1146, 190], fill=(233, 233, 233))
    for i in range(3):
        d.ellipse([834 + i * 28, 160, 848 + i * 28, 174], fill=(190, 190, 190))
    d.text((844, 206), "{", font=F("black", 96), fill=RED)
    d.text((1056, 206), "}", font=F("black", 96), fill=RED)
    for i, w in enumerate([150, 120, 165, 100]):
        d.rounded_rectangle([910, 236 + i * 52, 910 + w, 256 + i * 52], radius=8, fill=(225, 225, 225))
    d.text((980, 520), "JSON-LD", font=F("black", 38), fill=CH, anchor="mm")

def m_law(d):
    d.rounded_rectangle([830, 130, 1130, 470], radius=14, fill=WHITE, outline=LINE, width=3)
    for i, w in enumerate([220, 180, 240, 200, 160]):
        d.rounded_rectangle([862, 168 + i * 42, 862 + w, 186 + i * 42], radius=8, fill=(225, 225, 225))
    d.ellipse([1000, 350, 1120, 470], fill=PINK, outline=RED, width=5)
    d.text((1060, 410), "56", font=F("black", 46), fill=RED, anchor="mm")
    d.text((980, 520), "의료법", font=F("black", 34), fill=CH, anchor="mm")

def m_checkup(d):
    d.rounded_rectangle([830, 140, 1150, 400], radius=16, fill=WHITE, outline=LINE, width=3)
    d.rectangle([830, 140, 1150, 200], fill=CH)
    d.text((990, 170), "검진 예약", font=F("bold", 26), fill=WHITE, anchor="mm")
    for r in range(3):
        for c in range(4):
            x, y = 862 + c * 68, 226 + r * 56
            fill = RED if (r, c) in [(1, 2)] else PAPER
            d.rounded_rectangle([x, y, x + 52, y + 40], radius=8, fill=fill)
    d.text((990, 450), "검진 항목·준비·절차", font=F("bold", 28), fill=MUTE, anchor="mm")
    d.text((990, 510), "질문이 먼저 옵니다", font=F("black", 32), fill=RED, anchor="mm")

def m_clock(d):
    d.ellipse([870, 140, 1090, 360], outline=RED, width=8)
    d.line([980, 250, 980, 178], fill=CH, width=8)
    d.line([980, 250, 1038, 280], fill=CH, width=8)
    d.ellipse([966, 236, 994, 264], fill=RED)
    d.text((980, 420), "5 MIN", font=F("black", 52), fill=CH, anchor="mm")
    d.text((980, 490), "10가지 셀프 점검", font=F("bold", 28), fill=MUTE, anchor="mm")

# ---------------- content ----------------
S = "chatgpt-hospital-recommendation"
cover(S, "AI 검색", "ChatGPT가 우리 병원을 정확히 소개하게 만드는 5단계", "병원 AEO·GEO 입문 가이드", m_chat)
compare(S, "compare", "환자가 병원을 찾는 방식이 바뀌고 있습니다", "예전: 키워드 검색", ["\"강남 한의원\" 입력", "검색 결과 목록을 직접 비교", "광고·상위 노출이 선택에 큰 영향"], "지금: AI에게 질문", ["\"저녁 진료하는 한의원 알려줘\"", "AI가 정리한 답변을 먼저 확인", "정리된 공식 정보가 답변에 인용됨"])
steps(S, "steps", "병원 AEO·GEO 준비 5단계", [("기본 정보 일치", "병원명·주소·진료시간을 모든 채널에 똑같이"), ("정의 문장 만들기", "누가, 어디서, 무엇을 하는지 한 문장으로"), ("질문형 콘텐츠", "환자 질문을 제목으로, 답은 첫 두 문장에"), ("구조화 데이터·FAQ", "홈페이지에 병원 정보와 FAQ 표시"), ("작성자·날짜 표시", "원장명, 작성일, 수정일로 신뢰도 확보")])

S = "korean-medicine-clinic-marketing"
cover(S, "진료과별 전략", "한의원 마케팅,\n네이버와 AI 검색에서\n함께 선택받는 법", "대표 진료 하나를 모든 채널에 연결하기", m_hub)
flow(S, "flow", "한의원 마케팅 채널 연결 구조", "\"○○역 척추·관절 통증 한의원\"", [("네이버 플레이스", "첫 비교·예약 창구"), ("블로그", "증상 질문에 답하기"), ("홈페이지", "공식 자료실·FAQ"), ("AI 검색", "정리된 정보가 인용")], "상담·예약으로 연결")
checklist(S, "check", "게시 전 의료광고 점검 체크리스트", [("이런 표현은 빼세요", ["\"완치\", \"100%\" 같은 효과 보장 표현", "환자 치료 경험담, 전후 비교 사진", "다른 의료기관과 비교·비방하는 표현", "비급여 진료비 할인·면제로 환자 유인"])], "애매하면 게시 전에 심의 기준부터 확인하세요.")

S = "orthopedic-pain-clinic-marketing"
cover(S, "진료과별 전략", "정형외과·통증의원 마케팅, 증상 검색에서 내원까지", "끊기지 않는 4단계 연결 구조", m_funnel)
steps(S, "funnel", "통증 환자가 내원하기까지 4단계", [("증상 검색", "\"계단 내려갈 때 무릎 통증\"처럼 증상으로 검색"), ("정보 확인", "증상별 질문에 답하는 글에서 진료 과정 확인"), ("병원 비교", "플레이스에서 진료시간·주차·의료진 비교"), ("예약", "예약·전화 버튼이 바로 보여야 이탈이 줄어듦")])
table(S, "keywords", "정형외과·통증의원 키워드 조합표", ["부위", "증상·상황", "치료", "지역"], [["무릎", "계단 내려갈 때", "도수치료", "○○역"], ["허리", "아침에 뻣뻣함", "체외충격파", "○○동"], ["어깨", "팔이 안 올라감", "주사치료", "회사 근처"], ["손목", "저림", "재활운동", "○○구"]], "어깨 + 팔이 안 올라감 + ○○역")

S = "hospital-naver-place-checklist"
cover(S, "네이버", "병원 네이버 플레이스 점검 체크리스트 15가지", "매달 한 번, 첫 상담 창구 점검하기", m_check)
checklist(S, "checklist", "병원 네이버 플레이스 점검 15가지", [
    ("기본 정보", ["병원명 표기가 모든 채널과 같은가", "진료·점심시간, 휴진일이 최신인가", "전화번호가 실제 연결되는가", "진료과목이 실제 진료와 일치하는가"]),
    ("소개글·키워드", ["첫 줄에 지역 + 대표 진료 정의 문장", "대표 키워드가 환자가 쓰는 말인가", "과장·보장 표현이 없는가"]),
    ("사진·오시는 길", ["대표 사진이 실제 공간을 보여주는가", "의료진·진료실·대기실·외관 사진", "주차·대중교통·출입구 안내"]),
    ("예약·연결", ["예약·전화 버튼이 바로 보이는가", "홈페이지·블로그 링크 연결", "휴진·변경 사항을 소식으로 공지"]),
    ("리뷰 관리", ["진료 내용·개인정보 없이 일관된 답변", "대가성 리뷰 이벤트를 쓰지 않는가"])], "12개 이상: 양호 · 8~11개: 보완 · 7개 이하: 정비 먼저")

S = "hospital-marketing-agency-questions"
cover(S, "대행사 선택", "병원 마케팅 대행사,\n계약 전 꼭 물어야 할\n질문 7가지", "답변만 들어도 보이는 좋은 파트너의 기준", m_question)
compare(S, "compare", "좋은 제안 vs 주의할 제안", "좋은 제안", ["현재 문제 진단부터 시작", "월 업무량이 숫자로 명시됨", "상담·예약까지 성과로 봄", "계정·데이터가 병원 명의"], "주의할 제안", ["상품 목록부터 제시", "\"블로그 운영\"처럼 넓은 표현", "노출·순위만 보고", "순위·환자 수 보장"], lgood=True)
checklist(S, "questions", "계약 전 7가지 질문", [("미팅에서 물어보세요", ["우리 병원의 현재 문제는 무엇인가요?", "매달 정확히 무엇을, 얼마나 하나요?", "성과는 무엇으로 판단하나요?", "의료광고 규정은 어떻게 점검하나요?", "계정과 데이터는 누구 명의인가요?", "실제 담당자는 누구인가요?", "순위나 환자 수를 보장하나요?"])], "7번에 \"보장할 수 없다\"고 답하는 곳이 믿을 만합니다.")

S = "dermatology-ai-search-marketing"
cover(S, "진료과별 전략", "피부과 마케팅,\nAI 검색에서\n우리 병원이 먼저 보이려면", "질환·미용 검색을 나누는 홈페이지 GEO 설계", m_skin)
split(S, "compare", "질환 진료와 미용 시술은 검색 질문부터 다릅니다", "질환 진료 검색", ["두드러기·여드름·탈모 증상", "\"보험 적용이 되나요\"", "진단과 치료 계획 확인"], "미용 시술 검색", ["레이저·리프팅·보톡스 시술명", "가격·회복 기간·부작용", "의료진·장비·전후 사례"])
steps(S, "steps", "피부과 홈페이지 GEO 세팅 5단계", [("질환·미용 페이지 분리", "검색 의도가 다른 두 흐름을 따로"), ("시술 페이지 구조화", "원리·대상·과정·주의사항 순서로"), ("FAQ를 상담 질문으로", "답은 첫 두 문장에, FAQPage로 표시"), ("병원 정보 고정", "주소·진료시간·의료진을 구조화 데이터로"), ("가격·이벤트 검토", "할인·면제 표방 표현은 게시 전 점검")])

S = "dental-homepage-renewal-aeo"
cover(S, "진료과별 전략", "치과 홈페이지 리뉴얼,\nAI가 읽는 구조로\n다시 설계하기", "AEO·GEO를 위한 구조화 데이터 설계", m_code)
steps(S, "steps", "치과 홈페이지 구조화 4단계", [("정보 원장 정리", "병원명·주소·진료시간·의료진을 한 표로"), ("질문 단위 페이지", "임플란트·교정·충치·예방을 따로"), ("JSON-LD 적용", "Dentist·Physician·FAQ·경로 표시"), ("등록과 검증", "검색도구 등록, 리치 결과 테스트")])
table(S, "table", "치과 홈페이지 구조화 데이터 항목", ["항목", "schema.org", "넣을 정보"], [["병원 정보", "Dentist", "상호·주소·전화·시간"], ["의료진", "Physician", "이름·전문 분야"], ["진료 항목", "MedicalProcedure", "진료명·대상·과정"], ["자주 묻는 질문", "FAQPage", "질문과 답변"], ["칼럼", "Article", "제목·작성자·작성일"]], "Dentist + Physician + FAQPage 가 기본")

S = "medical-ad-law-56-content-strategy"
cover(S, "의료광고", "의료법 제56조를 지키면서\nAI 검색에 인용되는\n콘텐츠 쓰기", "규정과 인용을 함께 잡는 문장 설계", m_law)
compare(S, "compare", "같은 내용도 표현에 따라 달라집니다", "주의할 표현", ["전후 사진으로 결과를 강조", "다른 병원과 비교·비방", "환자 후기로 효과 증명", "100% 만족, 부작용 없음", "비급여 할인으로 환자 유인"], "안전한 표현", ["수술 과정과 회복 기간 안내", "적응증과 대상 환자 설명", "진료 원칙과 상담 절차 공개", "부작용·주의사항 고지", "비용 산정 기준 설명"])
checklist(S, "checklist", "게시 전 의료광고 자체 점검 8가지", [("문장을 만들 때", ["효과 보장·단정 표현이 없는가", "다른 병원과 비교·비방하지 않는가", "환자 경험담·전후 사진을 쓰지 않는가", "할인·면제로 유인하지 않는가"]), ("게시 전에", ["출처 없는 수치·통계가 없는가", "부작용·주의사항을 함께 적었는가", "의료진 이름·자격 표기가 정확한가", "심의 대상 여부를 확인했는가"])], "법률 판단이 필요한 사항은 전문가 검토를 권합니다.")

S = "internal-medicine-health-screening-ai-search"
cover(S, "진료과별 전략", "내과·건강검진,\n플레이스만으로\n부족한 이유", "검진 질문이 AI 검색으로 옮겨갑니다", m_checkup)
flow(S, "flow", "내과·검진센터의 채널 연결 구조", "\"○○동 내과·국가건강검진\"", [("네이버 플레이스", "가까운 병원 비교·예약"), ("블로그", "계절 질환·검진 준비"), ("홈페이지", "검진 항목·절차 안내"), ("AI 검색", "정리된 답이 인용")], "예약·검진 상담으로 연결")
compare(S, "compare", "플레이스만 운영 vs 홈페이지·AI까지", "플레이스만 운영", ["가까운 병원 비교에만 노출", "검진 절차 질문에 답하지 못함", "블로그 글이 묻히면 사라짐", "AI가 인용할 원본이 없음"], "홈페이지·AI까지", ["검진 안내 페이지가 기준 문서", "절차 질문에 답하는 콘텐츠", "플레이스·블로그 정보 일치", "검색과 AI에서 함께 인용"])

S = "ai-search-readiness-check-5min"
cover(S, "AI 검색", "우리 병원 홈페이지가\nAI에 읽히는지\n5분 만에 확인하기", "주소만 있으면 되는 셀프 점검", m_clock)
checklist(S, "checklist", "5분 자가 점검 10가지", [("검색엔진에 읽히는가", ["site:내주소 검색 시 페이지가 나오는가", "지역+진료과 검색 시 홈페이지가 나오는가", "구글·네이버 검색도구에 등록되어 있는가", "주소 뒤 /sitemap.xml 이 열리는가"]), ("정보가 글이 되어 있는가", ["첫 화면에 지역+진료과 정의 문장이 있는가", "주소·전화·진료시간이 글자로 적혀 있는가", "진료과목·의료진 페이지가 있는가", "자주 묻는 질문 페이지가 있는가", "최근 6개월 내 새 글이 있는가"]), ("AI에게 물어보기", ["AI 답변에 병원명·주소·진료시간이 정확한가"])], "7개 이상이면 기본은 갖춰진 상태입니다.")
steps(S, "steps", "점검 결과에 따른 다음 행동", [("0~4개 확인", "검색도구 등록과 기본 정보 글자화부터"), ("5~7개 확인", "FAQ와 진료 페이지를 채우기"), ("8~10개 확인", "질문 단위 콘텐츠 확장과 월 1회 기록")])
