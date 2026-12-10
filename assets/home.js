/* Home page: the bots, the portfolio builder, pricing. All figures come from the MT5 reports shown on the page. */
(function () {
  var S = window.SITE || {}, D = window.DESK, $ = function (id) { return document.getElementById(id); };
  var GOLD = { c: "", t: "Gold" }, NAS = { c: "nas", t: "Nasdaq 100" }, BTC = { c: "btc", t: "Bitcoin" };
  var REAL = "Real tick data", ONE = "1-minute data";

  var BOTS = [
    { k: "octave", name: "Gold Octave", mk: [GOLD], y: ["+16.9%", "+15.4%"], drop: "2.9%",
      d: "Several small gold strategies in one bot. Each waits for price to break a recent high or low, joins the move, and locks in profit quickly.",
      n: "Its latest 100 trades earned less than usual, so its health shows as below range. It still made money in that stretch.",
      shots: [{ t: "2025", id: "octave-2025", lot: "0.01", dep: 10000, net: 1690.09, pf: "2.91", win: "85.6%", tr: 550, dd: "2.9%", q: REAL }, { t: "2026", id: "octave-2026", lot: "0.01", dep: 10000, net: 1544.80, pf: "4.29", win: "90.3%", tr: 453, dd: "1.5%", q: REAL }] },
    { k: "daybreak", name: "Gold Daybreak", mk: [GOLD], y: ["+6.8%", "+25.9%"], drop: "2.1%",
      d: "Trades gold when price reaches yesterday's high or low. Every trade has a fixed stop, and most are closed within the hour.",
      n: "It takes small, fast profits, so it needs a low-spread account and a VPS. A slow connection will earn less than the test.",
      shots: [{ t: "2025", id: "daybreak-2025", lot: "0.10", dep: 10000, net: 683.74, pf: "1.43", win: "82.8%", tr: 198, dd: "2.1%", q: REAL }, { t: "2026", id: "daybreak-2026", lot: "0.10", dep: 10000, net: 2587.89, pf: "3.24", win: "86.8%", tr: 197, dd: "1.2%", q: REAL }] },
    { k: "ridge", name: "Gold Ridge", mk: [GOLD], y: ["+36.1%", "+54.5%"], drop: "6.8%",
      d: "Waits for gold to break its highest or lowest price of about three weeks, then follows it with a hard stop and three profit targets.",
      n: "It trades rarely. Weeks can pass with no trades at all, which is normal for this bot.",
      shots: [{ t: "2025", id: "ridge-2025", lot: "0.01 – 0.02", dep: 5000, net: 1804.47, pf: "2.94", win: "80.9%", tr: 225, dd: "4.8%", q: REAL }, { t: "2026", id: "ridge-2026", lot: "0.01 – 0.02", dep: 5000, net: 2725.46, pf: "5.70", win: "91.1%", tr: 237, dd: "6.8%", q: REAL }] },
    { k: "noise", name: "Noise NAS100", mk: [NAS], y: ["+11.9%", "+9.6%"], drop: "11.3%",
      d: "Trades the Nasdaq 100 during the US session only. It steps in when price moves further than a normal day would, and is always flat by the close.",
      n: "It loses more often than it wins: 4 winning trades out of 10. The wins are bigger than the losses, so it needs patience.",
      shots: [{ t: "2024 – 2026", id: "noise-2024-26", lot: "0.37 – 0.71", dep: 10000, net: 2881.68, pf: "1.26", win: "40.0%", tr: 608, dd: "11.3%", q: ONE }] },
    { k: "box", name: "Red/Black Box", mk: [GOLD, BTC], y: ["+15.8%", "+18.9%"], drop: "9.8%",
      d: "Trades breakouts on gold, and on Bitcoin buys when a failed breakout comes back. It holds for a day or two behind a trailing stop.",
      n: "Our newest bot, and its rules were tuned on these same years. On a $5,000 account at half the risk, the 2026 gold test made only $385.",
      shots: [{ t: "Gold 2025", id: "box-gold-2025", lot: "0.05 – 0.76", dep: 50000, net: 15343.88, pf: "1.72", win: "43.8%", tr: 89, dd: "9.8%", q: REAL }, { t: "Gold 2026", id: "box-gold-2026", lot: "0.01 – 0.34", dep: 50000, net: 16130.22, pf: "2.10", win: "42.7%", tr: 68, dd: "8.2%", q: REAL }, { t: "BTC 2025", id: "box-btc-2025", lot: "0.06 – 0.85", dep: 50000, net: 495.20, pf: "1.07", win: "41.0%", tr: 39, dd: "7.7%", q: REAL }, { t: "BTC 2026", id: "box-btc-2026", lot: "0.12 – 1.29", dep: 50000, net: 2777.87, pf: "1.28", win: "27.3%", tr: 44, dd: "8.5%", q: REAL }] },
    { k: "swing", name: "Swing Breaker", mk: [GOLD], y: ["–", "+73.3%"], drop: "5.3%",
      d: "Trades gold at its hourly turning points. When price breaks the last swing, it goes with it and trails the stop very closely.",
      n: "Keep the lot small. The 2026 test ran 0.01 lot on $1,000. At 0.10 lot on the same $1,000, the 2025 test lost the whole account.",
      shots: [{ t: "2025", id: "swing-2025", lot: "0.01", dep: 5000, net: 130.37, pf: "1.17", win: "71.7%", tr: 495, dd: "2.2%", q: REAL }, { t: "2026", id: "swing-2026", lot: "0.01", dep: 1000, net: 733.30, pf: "1.72", win: "77.3%", tr: 480, dd: "5.3%", q: REAL }] }
  ];
  var BY = {}; BOTS.forEach(function (b) { BY[b.k] = b; });

  var ICON = {
    good: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.5"/><path d="M5 8.2l2.1 2.1L11 6.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    warn: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.8l6.6 12H1.4L8 1.8z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 6.4v3.4M8 11.8v.1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    bad: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.5"/><path d="M8 4.8v6M5.4 8.4L8 11l2.6-2.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chev: '<svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2.5 5l4.5 4.5L11.5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    tick: '<svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2.5 7.4l3 3 6-6.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  var HEALTH = { Good: ["good", "On track"], Warning: ["warn", "Watch"], Off: ["bad", "Below range"] };
  function usd(v, d) { return (v < 0 ? "−$" : "$") + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function buyLink(b) { return S.razorpay || HX.wa("Hi, I want to buy " + b.name + " ($" + (S.price || "125") + ")."); }

  var IC = { wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.3z"/></svg>' };
  function contact(b) {   /* buy, try, ask: shown inside every bot */
    var A = ' target="_blank" rel="noopener" href="';
    return '<a class="btn btn-y"' + A + buyLink(b) + '">' + ("Buy for $" + S.price) + '</a><a class="btn btn-a"' + A + HX.wa("Hi, I want the 7-day free demo of " + b.name + ".") + '">' + "Free demo" + '</a><a class="btn btn-wa"' + A + HX.wa("Hi, I have a question about " + b.name + ".") + '">' + IC.wa + "WhatsApp</a>";
  }

  /* ---------- hero board ---------- */
  function board() {
    $("board").innerHTML = '<div class="bh">' + "Six bots" + "<span>" + "Backtest results" + "</span></div>" + BOTS.map(function (b) {
      return '<a class="cell" href="#bot-' + b.k + '"><span class="nm">' + b.name + "</span>" + spark(b.k) + '<span class="mk">' + b.mk.map(function (m) { return '<i class="' + m.c + '"></i>' + m.t; }).join(" ") + '</span><span class="ys"><span>2025 <b>' + b.y[0] + "</b></span><span>2026 <b>" + b.y[1] + "</b></span></span></a>";
    }).join("") + '<div class="bf"><b>' + "Tested on small lots, from 0.01." + "</b> " + "You can scale up: profit and drops grow together." + "</div>";
  }

  /* ---------- results: one row per bot ---------- */
  var open = {}, pickShot = {};
  function spark(k) {
    var a = HX.cum(D.bots[k].d.map(function (v) { return v / 1e5; })), lo = Math.min.apply(0, a), hi = Math.max.apply(0, a), p = "";
    for (var i = 0; i < a.length; i += 4) p += (i ? "L" : "M") + (i / (a.length - 1) * 120).toFixed(1) + "," + (36 - (a[i] - lo) / (hi - lo) * 34).toFixed(1);
    return '<svg class="spark" viewBox="0 0 120 38" aria-hidden="true"><path d="' + p + '"/></svg>';
  }
  function renderBots() {
    var L = { y1: "2025", y2: "2026 so far", dr: "Worst drop", he: "Health" };
    $("cols").innerHTML = "<span>" + "Bot" + "</span><span></span><span>" + L.y1 + "</span><span>" + L.y2 + "</span><span>" + L.dr + "</span><span>" + L.he + "</span><span>" + "Price" + "</span><span></span>";
    var host = $("botlist"); host.textContent = "";
    BOTS.forEach(function (b) {
      var h = HEALTH[D.bots[b.k].h.s], de = document.createElement("details"); de.className = "bot"; de.id = "bot-" + b.k; de.open = !!open[b.k];
      de.innerHTML = '<summary><div class="row"><div class="id"><span class="nm">' + b.name + '</span><div class="mk">' + b.mk.map(function (m) { return '<i class="' + m.c + '"></i>' + m.t; }).join(" ") + '</div></div><div class="sp">' + spark(b.k) + '</div><div class="val"><small>' + L.y1 + "</small>" + b.y[0] + '</div><div class="val"><small>' + L.y2 + "</small>" + b.y[1] + '</div><div class="val"><small>' + L.dr + "</small>" + b.drop + '</div><div class="hl"><span class="st ' + h[0] + '">' + ICON[h[0]] + h[1] + '</span></div><a class="btn btn-y sm by" target="_blank" rel="noopener" href="' + buyLink(b) + '">' + ("Buy $" + S.price) + '</a><span class="chev">' + ICON.chev + "</span></div></summary><div class=\"body\"></div>";
      de.addEventListener("toggle", function () { open[b.k] = de.open; if (de.open) body(b, de.querySelector(".body")); });
      host.appendChild(de); if (de.open) body(b, de.querySelector(".body"));
    });
  }
  /* a bot opens on its best test: the highest return on the account it was tested with */
  function best(b) { return b.shots.reduce(function (m, s, j) { return s.net / s.dep > b.shots[m].net / b.shots[m].dep ? j : m; }, 0); }
  function body(b, host) {
    var x = D.bots[b.k], i = b.k in pickShot ? pickShot[b.k] : best(b), s = b.shots[i], pos = s.net >= 0;
    var rows = [["Test account", usd(s.dep)], ["Lot size", s.lot], ["Net result", (pos ? "+" : "") + usd(s.net, 2)], ["Worst drop", s.dd], ["Trades", s.tr], ["Winning trades", s.win], ["Earned per $1 lost", "$" + s.pf]];
    var loss = x.mc.loss < 1 ? "fewer than 1" : Math.round(x.mc.loss);
    host.innerHTML = '<div class="side"><p>' + b.d + '</p><dl class="facts">' + rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("") + '</dl><div class="know"><b>' + "Good to know" + "</b>" + b.n + '</div><div class="btn-row">' + contact(b) + '</div></div><div class="main"><div><div class="shotbar"><div class="seg" role="group" aria-label="' + "Test period" + '"></div></div><button class="paper" type="button"><img alt=""></button><button class="paper" type="button"><img alt=""></button><p class="cap"></p></div><div class="duo"><div class="chart"><h4>' + "Is it still healthy?" + "</h4><p>" + "Its latest 100 trades, against 2,000 shuffles of the trades before them. Inside the band is normal." + '</p><div class="plot h"></div><div class="key"><span><i></i>' + "Latest 100 trades" + '</span><span><i class="b"></i>' + "Normal range" + '</span></div></div><div class="chart"><h4>' + "What could a year look like?" + "</h4><p>" + ("A Monte Carlo test: 4,000 simulated years. In " + loss + " of 100 the year ended in a loss; in the rough ones the account fell " + x.mc.dd + "% or more.") + '</p><div class="plot m"></div><div class="key"><span><i></i>' + "Middle result" + '</span><span><i class="b"></i>' + "9 in 10 simulated years" + "</span></div></div></div></div>";
    var seg = host.querySelector(".seg");
    b.shots.forEach(function (q, j) { var bt = document.createElement("button"); bt.type = "button"; bt.textContent = q.t; bt.setAttribute("aria-pressed", j === i); bt.addEventListener("click", function () { pickShot[b.k] = j; body(b, host); host.querySelectorAll(".seg button")[j].focus({ preventScroll: true }); }); seg.appendChild(bt); });
    var im = host.querySelectorAll(".paper img"), pa = host.querySelectorAll(".paper"), al = [b.name + " " + s.t + ": " + "account balance in the MetaTrader 5 Strategy Tester", b.name + " " + s.t + ": " + "results table from the MetaTrader 5 report"];
    ["", "-report"].forEach(function (e, j) { im[j].src = "assets/mt5/" + s.id + e + ".png"; im[j].alt = al[j]; im[j].width = j ? 1382 : 1640; im[j].height = j ? 741 : 400; pa[j].addEventListener("click", function () { zoom(im[j].src, al[j]); }); });
    host.querySelector(".cap").textContent = "Straight from MetaTrader 5's Strategy Tester. " + s.q + ". Click to enlarge.";
    var c = x.h.cone, st = function (a) { return [0].concat(a); };
    HX.plot(host.querySelector(".plot.h"), { h: 250, aria: b.name + ": " + HEALTH[x.h.s][1], bands: [[st(c[0]), st(c[4]), .12], [st(c[1]), st(c[3]), .14]], series: [{ v: st(x.h.live), c: "var(--green)", w: 2.4 }], mark: st(x.h.live), xt: [[0, "0"], [50, "50 trades"], [100, "100"]],
      tip: function (k) { var v = st(x.h.live)[k]; return ["Trade " + k + " · " + HX.pct(v) + " (" + HX.pct(st(c[0])[k]) + " … " + HX.pct(st(c[4])[k]) + ")", v]; } });
    HX.fan(host.querySelector(".plot.m"), x.mc, b.name + ": " + "range of 4,000 simulated years");
  }
  function zoom(src, alt) { var d = $("zoom"); d.querySelector("img").src = src; d.querySelector("img").alt = alt; d.showModal(); }
  $("zoom").addEventListener("click", function (e) { if (e.target === this || e.target.closest("button")) this.close(); });

  /* ---------- portfolio builder ---------- */
  var sel = HX.keys.slice(), tab = "grow", cache = {};
  function toggles(host, arr, cb, cls) {
    host.textContent = "";
    BOTS.forEach(function (b) { var bt = document.createElement("button"); bt.type = "button"; bt.setAttribute("aria-pressed", arr.indexOf(b.k) >= 0); bt.innerHTML = (cls ? "" : ICON.tick) + "<span>" + b.name + "</span>"; bt.addEventListener("click", function () { cb(b.k); }); host.appendChild(bt); });
  }
  function desk() {
    toggles($("pick"), sel, function (k) { var i = sel.indexOf(k); if (i >= 0) { if (sel.length === 1) return; sel.splice(i, 1); } else sel = HX.keys.filter(function (q) { return q === k || sel.indexOf(q) >= 0; }); desk(); });
    var x = HX.mix(sel), cum = HX.cum(x), ddv = HX.dd(x) * 100, mo = HX.months(x), up = mo.filter(function (v) { return v > 0; }).length, n = 0, cs = 0;
    sel.forEach(function (a, i) { sel.slice(i + 1).forEach(function (b) { cs += HX.corr(a, b); n++; }); });
    var T = [[HX.pct(cum[cum.length - 1], 1), "Simulated result, 23 months"], [ddv.toFixed(1) + "%", sel.length > 1 ? "Worst drop together. Alone, each was 5%" : "Worst drop of this one bot"], [up + " / " + mo.length, "Months in profit"], [n ? (cs / n).toFixed(2).replace("-", "−") : "–", "Average link between bots (1 = move as one)"]];
    $("tiles").innerHTML = T.map(function (r) { return "<div><b>" + r[0] + "</b><span>" + r[1] + "</span></div>"; }).join("");
    var v = $("dview"), seg = $("dtabs"), TB = [["grow", "Growth"], ["drop", "Drops"], ["link", "Correlation"], ["mc", "Monte Carlo"]];
    seg.textContent = "";
    TB.forEach(function (q) { var bt = document.createElement("button"); bt.type = "button"; bt.textContent = q[1]; bt.setAttribute("aria-pressed", q[0] === tab); bt.addEventListener("click", function () { tab = q[0]; desk(); }); seg.appendChild(bt); });
    var XT = [[0, "Jan 2025"], [Math.round(cum.length * .25), "Jul"], [Math.round(cum.length * .52), "Jan 2026"], [Math.round(cum.length * .78), "Jul"], [cum.length - 1, "Nov"]]; if (innerWidth < 600) XT = [XT[0], XT[2], XT[4]];
    var KEY = '<div class="key"><span><i></i>' + "Your mix" + '</span><span><i class="t"></i>' + "Each bot alone" + "</span></div>";
    if (tab === "grow") {
      v.innerHTML = '<div class="plot"></div>' + KEY + '<p class="say">' + "The grey lines are the bots on their own. The blue line is the same bots sharing one account, and it is calmer." + "</p>";
      HX.plot(v.querySelector(".plot"), { h: 340, aria: "Simulated growth of the selected bots together, and each alone", series: sel.map(function (k) { return { v: HX.cum(HX.day[k]), c: "var(--ink)", w: 1.3, o: .4 }; }).concat([{ v: cum, c: "var(--green)", w: 2.8 }]), mark: cum, xt: XT, tip: function (i) { return [HX.date(i) + " · " + HX.pct(cum[i], 1), cum[i]]; } });
    } else if (tab === "drop") {
      var u = HX.under(x);
      v.innerHTML = '<div class="plot"></div>' + KEY + '<p class="say">' + "How far the account sat below its best point on each day. Closer to zero is better." + "</p>";
      HX.plot(v.querySelector(".plot"), { h: 340, aria: "Drop below the previous high, day by day", fill: [u, "var(--green)"], series: sel.map(function (k) { return { v: HX.under(HX.day[k]), c: "var(--ink)", w: 1, o: .32 }; }).concat([{ v: u, c: "var(--green)", w: 2.2 }]), xt: XT, tip: function (i) { return [HX.date(i) + " · " + HX.pct(u[i], 1), u[i]]; } });
    } else if (tab === "link") {
      var h = '<div class="scroll"><table class="mx"><thead><tr><th></th>' + sel.map(function (k) { return "<th scope=\"col\">" + BY[k].name + "</th>"; }).join("") + "</tr></thead><tbody>";
      sel.forEach(function (a) { h += '<tr><th scope="row">' + BY[a].name + "</th>" + sel.map(function (b) { if (a === b) return '<td style="background:var(--mist);color:var(--dim)">1</td>'; var c = HX.corr(a, b); return '<td style="background:color-mix(in srgb,var(--green) ' + Math.round(Math.min(.5, Math.abs(c) * 1.1 + .04) * 100) + '%,transparent)">' + (c < -0.005 ? "−" : "") + Math.abs(c).toFixed(2) + "</td>"; }).join("") + "</tr>"; });
      v.innerHTML = h + '</tbody></table></div><p class="say">' + "1 means two bots win and lose in the same weeks. 0 means they have nothing to do with each other, which is what you want in a mix." + "</p>";
    } else {
      var id = sel.join(), m = cache[id] = cache[id] || HX.sim(x, 1000), lo = m.loss < 1 ? "Fewer than 1" : Math.round(m.loss);
      v.innerHTML = '<div class="plot"></div><div class="key"><span><i></i>' + "Middle result" + '</span><span><i class="b"></i>' + "9 in 10 simulated years" + '</span></div><p class="say">' + ("1,000 simulated years, made by reshuffling past weeks. " + lo + " in 100 ended in a loss, and the rough ones fell " + m.dd.toFixed(1) + "% or more. It can only replay the past: if the market changes, it won't know.") + "</p>";
      HX.fan(v.querySelector(".plot"), m, "Range of 1,000 simulated years for the selected bots");
    }
  }

  /* ---------- pricing ---------- */
  var pack = ["octave", "daybreak", "ridge", "noise", "box"];
  function price() {
    var one = $("oneSel"), keep = one.value || "octave";
    one.innerHTML = BOTS.map(function (b) { return '<option value="' + b.k + '">' + b.name + " · " + b.mk.map(function (m) { return m.t; }).join(" + ") + "</option>"; }).join(""); one.value = keep;
    $("oneBuy").href = buyLink(BY[keep]);
    toggles($("five"), pack, function (k) { var i = pack.indexOf(k); if (i >= 0) pack.splice(i, 1); else { if (pack.length === 5) pack.shift(); pack.push(k); } price(); }, 1);
    var ok = pack.length === 5, nm = BOTS.filter(function (b) { return pack.indexOf(b.k) >= 0; }).map(function (b) { return b.name; });
    $("cnt").textContent = ok ? "Your five. Tap another to swap it in." : ("Pick " + (5 - pack.length) + " more");
    var a = $("packBuy"); a.setAttribute("aria-disabled", !ok); a.href = ok ? (S.razorpayPack || HX.wa("Hi, I want the 5-bot pack ($" + (S.packPrice || "500") + "): " + nm.join(", ") + ".")) : "#pricing";
  }
  $("oneSel").addEventListener("change", price);

  HX.onDraw(function () { board(); renderBots(); desk(); price(); });
  HX.start();

  /* links straight to a section, or to one bot (#bot-ridge opens it) */
  function hash() { var e = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (!e) return; if (e.classList.contains("bot")) e.open = true; e.scrollIntoView({ behavior: "instant", block: "start" }); }
  hash(); addEventListener("load", hash); addEventListener("hashchange", hash);
})();
