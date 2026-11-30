"""Builds the 5 'How DCA works' carousel slides (1080x1350) as HTML; screenshot with headless Chrome."""
GOLD1, GOLD2, GOLD3 = "#FFE7AE", "#F2B950", "#C7842C"
MINT, RISK, TEXT, MUTED, DIM, LINE = "#5EEBBE", "#FF9A7A", "#F3F2EE", "#9EA3B3", "#6D7284", "rgba(255,255,255,.09)"

def path(pts): return "M" + " L".join(f"{x:.0f},{y:.0f}" for x, y in pts)

def svg(body, h=560):
    return f'''<svg viewBox="0 0 900 {h}" width="900" height="{h}" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="{GOLD3}"/><stop offset=".6" stop-color="{GOLD2}"/><stop offset="1" stop-color="{GOLD1}"/></linearGradient>
<linearGradient id="fade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="{GOLD2}" stop-opacity=".22"/><stop offset="1" stop-color="{GOLD2}" stop-opacity="0"/></linearGradient>
<linearGradient id="red" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="{RISK}" stop-opacity="0"/><stop offset="1" stop-color="{RISK}" stop-opacity=".35"/></linearGradient></defs>
{"".join(f'<line x1="40" x2="860" y1="{y}" y2="{y}" stroke="{LINE}"/>' for y in range(80, h-40, 100))}
{body}</svg>'''

def dot(x, y, c=GOLD2, r=11): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke="#07080C" stroke-width="4"/>'
def tag(x, y, s, c=GOLD1, anchor="start", size=26): return f'<text x="{x}" y="{y}" fill="{c}" font-family="JetBrains Mono" font-weight="600" font-size="{size}" text-anchor="{anchor}">{s}</text>'
def label(x, y, s, c=MUTED, anchor="start", size=24): return f'<text x="{x}" y="{y}" fill="{c}" font-family="Manrope" font-weight="600" font-size="{size}" text-anchor="{anchor}">{s}</text>'

# slide 2: one small trade, price goes its way
p2 = [(40,330),(120,320),(200,300),(260,318),(330,270),(400,285),(470,230),(540,245),(610,190),(680,200),(760,150),(860,130)]
d2 = svg(f'''<path d="{path(p2)} L860,520 L40,520 Z" fill="url(#fade)"/><path d="{path(p2)}" fill="none" stroke="url(#g)" stroke-width="6" stroke-linejoin="round"/>
<line x1="200" x2="860" y1="300" y2="300" stroke="{MUTED}" stroke-dasharray="8 10" stroke-width="2"/>{label(860,290,"entry price",anchor="end")}
{dot(200,300)}{tag(200,365,"BUY 0.01",anchor="middle")}
<circle cx="760" cy="150" r="30" fill="{MINT}"/><path d="M745,151 l11,11 l20,-22" fill="none" stroke="#07080C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
{label(760,108,"closed in profit",MINT,"middle",26)}''')

# slide 3: price goes against, layers get bigger, average follows
p3 = [(40,140),(130,150),(170,145),(250,200),(300,190),(380,260),(430,250),(520,330),(570,320),(660,410),(860,440)]
layers = [(170,145,"0.01"),(300,190,"0.02"),(430,250,"0.02"),(570,320,"0.03")]
avg = [(170,145),(300,175),(300,175),(430,215),(430,215),(570,270),(570,270),(860,270)]
avgp = "M170,145 L300,145 L300,175 L430,175 L430,215 L570,215 L570,268 L860,268"
d3 = svg(f'''<path d="{path(p3)}" fill="none" stroke="url(#g)" stroke-width="6" stroke-linejoin="round"/>
<path d="{avgp}" fill="none" stroke="{MINT}" stroke-width="4" stroke-dasharray="12 10"/>{label(860,255,"average price",MINT,"end",26)}
{"".join(dot(x,y)+tag(x,y+58,s,anchor="middle") for x,y,s in layers)}
{label(40,515,"a real basket from our backtest: sizes are calculated, never doubled",MUTED,"start",24)}''')

# slide 4: small bounce closes the whole basket
p4 = [(40,140),(130,150),(170,145),(250,200),(300,190),(380,260),(430,250),(520,330),(570,320),(640,400),(700,420),(760,340),(800,300),(860,250)]
d4 = svg(f'''<rect x="700" y="268" width="160" height="152" fill="{MINT}" opacity=".08"/>
<path d="{path(p4)}" fill="none" stroke="url(#g)" stroke-width="6" stroke-linejoin="round"/>
<path d="M170,145 L300,145 L300,175 L430,175 L430,215 L570,215 L570,268 L860,268" fill="none" stroke="{MINT}" stroke-width="4" stroke-dasharray="12 10"/>
{"".join(dot(x,y) for x,y,s in layers)}
<line x1="700" x2="700" y1="420" y2="268" stroke="{MINT}" stroke-width="3"/><path d="M690,285 L700,268 L710,285" fill="none" stroke="{MINT}" stroke-width="3"/>
{label(680,470,"only a partial bounce",MINT,"end",26)}
<circle cx="800" cy="268" r="30" fill="{MINT}"/><path d="M785,269 l11,11 l20,-22" fill="none" stroke="#07080C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
{label(800,226,"all layers closed",MINT,"middle",26)}
{label(40,515,"price never returned to the first entry, yet the basket closed in profit",MUTED,"start",24)}''')

# slide 5: a doubling (martingale) ladder vs a real V35 basket
def bars(x0, sizes, col, title, total):
    out = label(x0, 50, title, TEXT, "start", 28)
    for i, s in enumerate(sizes):
        y = 90 + i * 92; w = s / 0.08 * 300
        out += f'<rect x="{x0}" y="{y}" width="{max(w,14):.0f}" height="56" rx="12" fill="{col}"/>' + tag(x0 + max(w,14) + 16, y + 38, f"{s:.2f}", col, "start", 26)
    out += label(x0, 470, f"total {total:.2f} lots", col, "start", 28)
    return out
d5 = svg(bars(40, [0.01, 0.02, 0.04, 0.08], "#6D7284", "Doubling bot", 0.15) +
         '<line x1="450" x2="450" y1="30" y2="490" stroke="rgba(255,255,255,.12)" stroke-width="2"/>' +
         bars(490, [0.01, 0.02, 0.02, 0.03], GOLD2, "Harxh's V35", 0.08), 520)

SL = [
 dict(n=1, cover=True, title='How a <span class="g">DCA gold bot</span> really works', sub="Explained in 5 simple slides, with a real basket from our backtest.", diagram=None),
 dict(n=2, kicker="STEP 1", title="It starts with <span class=\"g\">one small trade</span>", sub="The bot opens a small position. If gold moves its way, it closes in profit. Most trades end right here, with no extra layers.", diagram=d2),
 dict(n=3, kicker="STEP 2", title="Price goes against it, <span class=\"g\">so it adds</span>", sub="When gold moves the other way, the bot adds a layer at a better price. Each size is calculated, not doubled, so the average price moves closer to where gold is now.", diagram=d3),
 dict(n=4, kicker="STEP 3", title="A <span class=\"g\">partial bounce</span> closes everything", sub="Because the average moved down with price, gold doesn't need to come all the way back. A partial bounce closes every layer together, in profit.", diagram=d4),
 dict(n=5, kicker="WHY IT'S DIFFERENT", title='Built smarter than <span class="g">a doubling bot</span>', sub="Same 4 layers, about half the size. Smaller layers mean less pressure on your account when gold keeps moving.", diagram=d5,
      rules=["Layer sizes calculated for every trade", "Wider gaps when gold is trending", "Runs on its own, 24 hours, Mon to Fri"]),
]

CSS = '''@import url("https://fonts.googleapis.com/css2?family=Unbounded:wght@600;700&family=Manrope:wght@500;600;700&family=JetBrains+Mono:wght@500;600&display=swap");
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1350px;background:#07080C;color:#F3F2EE;font-family:Manrope,sans-serif;overflow:hidden}
.s{position:relative;width:1080px;height:1350px;padding:64px 90px 60px;display:flex;flex-direction:column;gap:26px;overflow:hidden}
.card svg{width:800px;height:auto}
.risk .card svg{width:680px}
.last .card svg{width:700px}
.last h1{font-size:70px}
.last .sub{font-size:32px}
.risk h1{font-size:68px}
.risk .sub{font-size:31px}
.risk .rules div{font-size:27px}
.cover .card svg{width:720px}
.glow{position:absolute;border-radius:50%;filter:blur(110px);pointer-events:none}
.top{display:flex;align-items:center;gap:16px;font:600 30px Unbounded}
.mark{width:56px;height:56px;border-radius:16px;background:linear-gradient(100deg,#FFE7AE,#F2B950 45%,#C7842C);display:grid;place-items:center;color:#1B1206;font:700 28px Unbounded}
.count{margin-left:auto;font:600 26px "JetBrains Mono";color:#9EA3B3}
.kick{font:600 26px "JetBrains Mono";letter-spacing:.16em;color:#F2B950}
.kick.r{color:#FF9A7A}
h1{font:700 76px/1.06 Unbounded;letter-spacing:-.03em}
.cover h1{font-size:94px;line-height:1.02}
.g{background:linear-gradient(100deg,#FFE7AE,#F2B950 45%,#C7842C);-webkit-background-clip:text;background-clip:text;color:transparent}
.r{color:#FF9A7A}
.sub{font:500 36px/1.42 Manrope;color:#B9BDCA}
.card{border-radius:36px;background:rgba(255,255,255,.035);border:2px solid rgba(255,255,255,.08);padding:20px 0;display:flex;justify-content:center}
.card.r{border-color:rgba(255,154,122,.3);background:rgba(255,154,122,.05)}
.rules{display:flex;flex-direction:column;gap:14px}
.rules div{font:600 30px Manrope;display:flex;gap:16px;align-items:center}
.rules div::before{content:"";width:16px;height:16px;border-radius:50%;background:#5EEBBE;flex:none}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center;font:600 26px Manrope;color:#6D7284}
.swipe{color:#F2B950;font:600 28px Manrope}
.cta{margin-top:auto;padding:28px 34px;border-radius:28px;background:linear-gradient(100deg,rgba(242,185,80,.18),rgba(242,185,80,.04));border:2px solid rgba(242,185,80,.35);font:700 32px Manrope}
.cta small{display:block;margin-top:8px;font:500 22px Manrope;color:#9EA3B3}
.coverbig{margin-top:30px;display:flex;flex-direction:column;gap:22px}
.pill{display:inline-flex;align-self:flex-start;padding:14px 26px;border-radius:999px;background:rgba(255,255,255,.05);border:2px solid rgba(255,255,255,.1);font:600 28px "JetBrains Mono";color:#FFE7AE}'''

for s in SL:
    glow = (f'<div class="glow" style="width:820px;height:820px;left:-260px;top:-300px;background:rgba(242,185,80,.30)"></div>'
            f'<div class="glow" style="width:700px;height:700px;right:-300px;bottom:-200px;background:{"rgba(255,154,122,.18)" if s.get("risk") else "rgba(140,125,255,.20)"}"></div>')
    top = f'<div class="top"><span class="mark">H</span>Harxh\'s V35<span class="count">{s["n"]}/5</span></div>'
    if s.get("cover"):
        body = f'''<div class="coverbig"><span class="pill">XAUUSD · MT5 · DCA</span><h1>{s["title"]}</h1><p class="sub">{s["sub"]}</p></div>
<div class="card" style="margin-top:10px">{svg(f'<path d="{path(p4)}" fill="none" stroke="url(#g)" stroke-width="6" stroke-linejoin="round"/>' + "".join(dot(x,y) for x,y,_ in layers), 560)}</div>
<div class="foot"><span>Live results daily on Telegram</span><span class="swipe">Swipe →</span></div>'''
    else:
        extra = ""
        if s.get("rules"): extra = '<div class="rules">' + "".join(f"<div>{x}</div>" for x in s["rules"]) + "</div>"
        foot = ('<div class="cta">Daily live results on Telegram · link in bio<small>Trading involves risk. Not financial advice.</small></div>'
                if s["n"] == 5 else '<div class="foot"><span>Trading involves risk of loss.</span><span class="swipe">Swipe →</span></div>')
        body = (f'<div class="kick{" r" if s.get("risk") else ""}">{s["kicker"]}</div><h1>{s["title"]}</h1>'
                f'<div class="card{" r" if s.get("risk") else ""}">{s["diagram"]}</div><p class="sub">{s["sub"]}</p>{extra}{foot}')
    html = f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="s{" cover" if s.get("cover") else ""}{" risk" if s.get("risk") else ""}{" last" if s["n"]==5 else ""}">{glow}{top}{body}</div></body></html>'
    open(f"slide{s['n']}.html", "w").write(html)
print("ok")
