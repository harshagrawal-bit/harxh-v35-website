"""Reel 'Martingale ka darr' - data cards for the 25-45 s part (1080x1920, 9:16), HTML -> headless Chrome PNG.
Every number is from the Harxh's V35 MT5 backtest: 27 May - 18 Dec 2025, 100% real ticks, $60,000, 5 x 0.01 start.
Basket stats: positions from the tester journal, grouped into baskets (closes on one side within 5 s),
floating DD per basket from M1 highs/lows (scratchpad reel_stats.py). Account figures: MT5 report."""
import subprocess, os
HERE = os.path.dirname(os.path.abspath(__file__))

CSS = '''@import url("https://fonts.googleapis.com/css2?family=Unbounded:wght@600;700&family=Manrope:wght@500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap");
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;background:#07080C;color:#F3F2EE;font-family:Manrope,sans-serif;overflow:hidden}
.s{position:relative;width:1080px;height:1920px;padding:250px 90px 420px;display:flex;flex-direction:column;justify-content:center;gap:34px;overflow:hidden}
.glow{position:absolute;border-radius:50%;filter:blur(140px);z-index:0}
.s>*:not(.glow){position:relative;z-index:1}
.kick{font:600 30px "JetBrains Mono";letter-spacing:.14em;color:#F2B950}
.kick.r{color:#FF9A7A}
.big{font:700 300px/0.95 Unbounded;letter-spacing:-.05em}
.big.mid{font-size:200px}
.g{background:linear-gradient(100deg,#FFE7AE,#F2B950 45%,#C7842C);-webkit-background-clip:text;background-clip:text;color:transparent}
.m{color:#5EEBBE}
.r{color:#FF9A7A}
h1{font:700 64px/1.12 Unbounded;letter-spacing:-.02em}
.sub{font:500 40px/1.4 Manrope;color:#B9BDCA}
.sub b{color:#F3F2EE;font-weight:800}
.grid{display:grid;grid-template-columns:repeat(10,1fr);gap:16px;width:760px}
.grid i{display:block;aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.10)}
.grid i.on{background:linear-gradient(135deg,#FFE7AE,#F2B950 50%,#C7842C)}
.bar{height:44px;border-radius:22px;background:rgba(255,255,255,.08);overflow:hidden}
.bar>div{height:100%;border-radius:22px;background:linear-gradient(90deg,#C7842C,#F2B950 60%,#FFE7AE)}
.bar.m>div{background:linear-gradient(90deg,#2BB58A,#5EEBBE)}
.row{display:flex;justify-content:space-between;font:700 38px Manrope;margin-bottom:14px}
.row span:last-child{font-family:"JetBrains Mono"}
.src{font:600 24px/1.45 Manrope;color:#6D7284}
table{width:100%;border-collapse:separate;border-spacing:0 14px;font:600 32px Manrope}
th{font:600 24px "JetBrains Mono";color:#9EA3B3;text-align:right;padding:0 14px;letter-spacing:.04em}
th:first-child,td:first-child{text-align:left}
td{background:rgba(255,255,255,.04);padding:26px 14px;text-align:right;font-family:"JetBrains Mono";font-weight:600}
td:first-child{border-radius:18px 0 0 18px;font-family:Manrope;font-weight:800;padding-left:26px}
td:last-child{border-radius:0 18px 18px 0;padding-right:26px}
tr.hl td{background:rgba(242,185,80,.13)}
.box{border-radius:32px;padding:38px 42px;background:rgba(255,154,122,.06);border:2px solid rgba(255,154,122,.35);font:600 38px/1.45 Manrope}
.box b{color:#FF9A7A}
.shot{border-radius:24px;overflow:hidden;border:2px solid rgba(255,255,255,.12);background:#fff}
.shot img{display:block;width:100%}
.tagline{display:inline-flex;align-self:flex-start;padding:14px 26px;border-radius:999px;background:rgba(255,255,255,.05);border:2px solid rgba(255,255,255,.1);font:600 26px "JetBrains Mono";color:#FFE7AE}
'''
SRC = "MT5 backtest · 100% real ticks · 27 May – 18 Dec 2025 · $60,000 · start 5×0.01<br>Not live results. Trading involves risk."

def glow(warm=True):
    return ('<div class="glow" style="width:900px;height:900px;left:-320px;top:-200px;background:rgba(242,185,80,.22)"></div>'
            f'<div class="glow" style="width:800px;height:800px;right:-360px;bottom:120px;background:{"rgba(140,125,255,.16)" if warm else "rgba(255,154,122,.16)"}"></div>')

def dots(on):
    return '<div class="grid">' + "".join(f'<i class="{"on" if i < on else ""}"></i>' for i in range(100)) + '</div>'

CARDS = {
 "1_baskets": f'''{glow()}<span class="tagline">MT5 BACKTEST · 7 MAHINE</span>
<div class="big mid g">21,421</div><h1>baskets ka data</h1>
<p class="sub">27 May – 18 Dec 2025 · <b>100% real ticks</b><br>$60,000 account · start 5 × 0.01</p>
<p class="src">Basket = first entry + its layers, closed together. Not live results.</p>''',

 "2_no_layer": f'''{glow()}<div class="kick">100 MEIN SE</div>
<div class="big g">81%</div><h1>baskets <span class="m">bina ek bhi layer</span> ke close</h1>
{dots(81)}
<p class="sub">17,321 of 21,421 baskets · median 1 minute mein close</p><p class="src">{SRC}</p>''',

 "3_layered_profit": f'''{glow()}<div class="kick">JO 19% LAYER MEIN GAYE</div>
<div class="big g">98%</div><h1>unme se <span class="m">profit mein</span> close</h1>
<div><div class="row"><span>Layered baskets in profit</span><span>4,028 / 4,100</span></div><div class="bar m"><div style="width:98.2%"></div></div></div>
<p class="sub">Layer size calculated hota hai — <b>double nahi</b>.</p><p class="src">{SRC}</p>''',

 "4_one_hour": f'''{glow()}<div class="kick">LAYERED BASKETS · KITNI JALDI?</div>
<div class="big g">78%</div><h1><span class="m">1 ghante</span> ke andar close</h1>
<div><div class="row"><span>1 ghante mein</span><span>78%</span></div><div class="bar"><div style="width:78%"></div></div></div>
<div><div class="row"><span>1 din mein</span><span>99%</span></div><div class="bar"><div style="width:99%"></div></div></div>
<p class="src">{SRC}</p>''',

 "5_dd": f'''{glow()}<div class="kick">LAYERED BASKET KA TYPICAL DRAWDOWN</div>
<div class="big g">$31</div><h1>on a <span class="m">$60,000</span> account</h1>
<p class="sub">10 mein se 9 layered baskets: <b>$201 se kam</b> DD<br>100 mein se 99: <b>$2,381 se kam</b></p>
<p class="src">Median worst floating loss per layered basket. {SRC}</p>''',

 "6_table": f'''{glow()}<div class="kick">FULL DATA · 21,421 BASKETS</div><h1>Kitni layers, kitna DD?</h1>
<table><tr><th>LAYERS</th><th>BASKETS</th><th>TYPICAL DD</th><th>CLOSE TIME</th><th>PROFIT</th></tr>
<tr class="hl"><td>0</td><td>80.9%</td><td>$4</td><td>1 min</td><td>97.9%</td></tr>
<tr><td>1–2</td><td>12.1%</td><td>$19</td><td>13 min</td><td>98.3%</td></tr>
<tr><td>3–5</td><td>4.5%</td><td>$67</td><td>45 min</td><td>98.5%</td></tr>
<tr><td>6–10</td><td>2.0%</td><td>$212</td><td>2 h</td><td>97.1%</td></tr>
<tr><td>11+</td><td>0.5%</td><td>$1,224</td><td>8.5 h</td><td>100%</td></tr></table>
<p class="src">Typical = median. DD = worst floating loss of the basket. {SRC}</p>''',

 "7_honest": f'''{glow(False)}<div class="kick r">HONEST BAAT</div>
<h1>Risk <span class="r">zero nahi</span> hai</h1>
<div class="box">Har ~180 baskets mein <b>1 gehri</b> jaati hai (11+ layers).<br><br>
Sabse bura moment (MT5 report):<br><b>equity drawdown $40,658 — 38%</b><br><br>
Isliye lot size hamesha <b>capital ke hisaab se</b>.</div>
<p class="src">{SRC}</p>''',

 "8_mt5_report": f'''{glow()}<span class="tagline">REAL MT5 STRATEGY TESTER REPORT</span>
<div class="shot"><img src="mt5_report_results_only.png"></div>
<p class="sub">$60,000 → <b>$152,486</b> · 7 mahine · 100% real ticks</p>
<p class="src">Unedited MT5 report (input settings cropped out). Backtest, not live results. Trading involves risk.</p>''',
}

for name, body in CARDS.items():
    html = f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="s">{body}</div></body></html>'
    hp = os.path.join(HERE, f"card{name}.html"); open(hp, "w").write(html)
    subprocess.run(["google-chrome", "--headless=new", "--disable-gpu", "--hide-scrollbars", "--virtual-time-budget=4000",
                    f"--screenshot={os.path.join(HERE, f'card{name}.png')}", "--window-size=1080,1920", f"file://{hp}"],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    print("card" + name + ".png")
