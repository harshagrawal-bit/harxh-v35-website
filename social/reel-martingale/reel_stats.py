"""Basket stats for the reel, pure Python: positions from a tester log, baskets = closes on one side within 5 s.
Floating drawdown per basket from M1 bars (worst low for buys / high for sells, spread ignored)."""
import re, sys, csv, bisect, statistics as st
from datetime import datetime, timedelta
log, dep = sys.argv[1], float(sys.argv[2])
rm = re.compile(r"\t(\d{4}\.\d\d\.\d\d \d\d:\d\d:\d\d)\s+market (buy|sell) ([\d.]+) XAUUSD(?:, close #(\d+))?")
ro = re.compile(r"\t(\d{4}\.\d\d\.\d\d \d\d:\d\d:\d\d)\s+order performed (buy|sell) ([\d.]+) at ([\d.]+) \[#(\d+)")
F = "%Y.%m.%d %H:%M:%S"
opens, tr, pend = {}, [], None
for line in open(log, encoding="utf-8", errors="ignore"):
    if "\tTrade\t" not in line: continue
    m = rm.search(line)
    if m: pend = m.groups(); continue
    o = ro.search(line)
    if o and pend:
        t, side, vol, px, oid = o.groups(); vol = float(vol); px = float(px)
        if pend[3]:
            op = opens.pop(int(pend[3]), None)
            if op:
                sg = 1 if op["side"] == "buy" else -1
                tr.append(dict(to=datetime.strptime(op["t"], F), tc=datetime.strptime(t, F), side=op["side"], lots=vol,
                               open=op["px"], pnl=sg * (px - op["px"]) * vol * 100))
        else:
            opens[int(oid)] = dict(t=t, side=side, px=px)
        pend = None
print(f"positions closed {len(tr)}, open at end {len(opens)}, realised ${sum(x['pnl'] for x in tr):,.0f}")

# baskets: per side, sorted by close time, a gap > 5 s starts a new basket
bks = []
for side in ("buy", "sell"):
    xs = sorted([x for x in tr if x["side"] == side], key=lambda x: x["tc"]); cur = []
    for x in xs:
        if cur and (x["tc"] - cur[-1]["tc"]).total_seconds() > 5: bks.append(cur); cur = []
        cur.append(x)
    if cur: bks.append(cur)

# M1 bars
bars = {}
with open("/home/harsh/EA/backtests/study/TSCALP/10_m1bars_20250527_0000.csv") as f:
    for r in csv.DictReader(f):
        bars[datetime.strptime(r["time"], "%Y.%m.%d %H:%M")] = (float(r["low"]), float(r["high"]))
bt = sorted(bars)

R = []
for b in bks:
    b.sort(key=lambda x: x["to"]); t0 = b[0]["to"]; tc = max(x["tc"] for x in b)
    first = [x for x in b if (x["to"] - t0).total_seconds() <= 2]       # the first entry (+ its extra legs)
    layers = [x for x in b if (x["to"] - t0).total_seconds() > 2]
    # worst floating loss: at each minute, positions opened by then
    i = bisect.bisect_left(bt, t0.replace(second=0)); j = bisect.bisect_right(bt, tc)
    worst = 0.0
    for k in range(i, j):
        tm = bt[k]; lo, hi = bars[tm]; fl = 0.0
        for x in b:
            if x["to"] <= tm + timedelta(seconds=59) and x["tc"] > tm:
                fl += ((lo - x["open"]) if x["side"] == "buy" else (x["open"] - hi)) * x["lots"] * 100
        worst = min(worst, fl)
    R.append(dict(t0=t0, mins=(tc - t0).total_seconds() / 60, nl=len(set(x["to"] for x in layers)),
                  lots=sum(x["lots"] for x in b), pnl=sum(x["pnl"] for x in b), dd=-worst))

n = len(R); L = [r for r in R if r["nl"] > 0]; N = [r for r in R if r["nl"] == 0]
pct = lambda a, b: 100 * a / b if b else 0
print(f"baskets {n}: no layer {len(N)} ({pct(len(N),n):.1f}%), with layers {len(L)} ({pct(len(L),n):.1f}%)")
print(f"closed in profit: all {pct(sum(r['pnl']>0 for r in R),n):.1f}%, layered {pct(sum(r['pnl']>0 for r in L),len(L)):.1f}%")
print(f"profit share: no-layer baskets {pct(sum(r['pnl'] for r in N), sum(r['pnl'] for r in R)):.0f}%")
for lab, q in (("1-2 layers", lambda r: 1 <= r["nl"] <= 2), ("3-5", lambda r: 3 <= r["nl"] <= 5), ("6-10", lambda r: 6 <= r["nl"] <= 10), ("11+", lambda r: r["nl"] >= 11)):
    s = [r for r in R if q(r)]
    if s: print(f"  {lab:10s} n={len(s):5d} ({pct(len(s),n):4.1f}%)  median DD ${st.median(r['dd'] for r in s):,.0f}  avg DD ${st.mean(r['dd'] for r in s):,.0f}  max DD ${max(r['dd'] for r in s):,.0f}  median mins {st.median(r['mins'] for r in s):.0f}  median lots {st.median(r['lots'] for r in s):.2f}")
if L:
    print(f"layered: median layers {st.median(r['nl'] for r in L):.0f}, avg DD ${st.mean(r['dd'] for r in L):,.0f}, median DD ${st.median(r['dd'] for r in L):,.0f}, "
          f"closed within 1 h {pct(sum(r['mins']<=60 for r in L),len(L)):.0f}%, within 1 day {pct(sum(r['mins']<=1440 for r in L),len(L)):.0f}%")
    srt = sorted(r["dd"] for r in L); print(f"  DD percentiles layered: 90% under ${srt[int(.9*len(srt))]:,.0f}, 99% under ${srt[int(.99*len(srt))]:,.0f}")
print(f"no-layer avg DD ${st.mean(r['dd'] for r in N):,.0f}; worst basket DD ${max(r['dd'] for r in R):,.0f} on {max(R,key=lambda r:r['dd'])['t0']:%d %b %Y} ({max(R,key=lambda r:r['dd'])['nl']} layers, {max(R,key=lambda r:r['dd'])['lots']:.2f} lots)")
print(f"worst basket result ${min(r['pnl'] for r in R):,.2f}; days {(max(r['t0'] for r in R)-min(r['t0'] for r in R)).days}; baskets/day {n/max(1,(max(r['t0'] for r in R)-min(r['t0'] for r in R)).days):.0f}")
print("TABLE")
for lab, q in (("0", lambda r: r["nl"] == 0), ("1-2", lambda r: 1 <= r["nl"] <= 2), ("3-5", lambda r: 3 <= r["nl"] <= 5), ("6-10", lambda r: 6 <= r["nl"] <= 10), ("11+", lambda r: r["nl"] >= 11)):
    s = [r for r in R if q(r)]
    print(f"{lab}|{len(s)}|{pct(len(s),n):.1f}|{st.median(r['dd'] for r in s):.0f}|{st.median(r['mins'] for r in s):.0f}|{pct(sum(r['pnl']>0 for r in s),len(s)):.1f}|{st.median(r['lots'] for r in s):.2f}")
print("layered profit count", sum(r['pnl']>0 for r in L), "of", len(L), "| within 1h", sum(r['mins']<=60 for r in L))
