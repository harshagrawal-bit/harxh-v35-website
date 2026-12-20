/* Shared by the home page and the FAQ page: links, theme, chart drawing. */
(function () {
  var S = window.SITE || {}, HX = window.HX = {}, subs = [];
  HX.onDraw = function (f) { subs.push(f); };
  HX.wa = function (text) { return S.whatsappNumber ? "https://wa.me/" + S.whatsappNumber + "?text=" + encodeURIComponent(text) : ""; };

  /* links and contact details from config.js */
  var links = {
    demo: HX.wa("Hi, I want the 7-day free demo. Bot: "),
    chat: HX.wa("Hi, I have a question about RENOVAR TECH bots."),
    call: S.phone || S.whatsappNumber ? "tel:+" + (S.phone || S.whatsappNumber) : "",
    telegram: S.telegram || "", community: S.whatsappCommunity || "", tracking: S.liveTracking || ""
  };
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var u = links[a.getAttribute("data-link")];
    if (u) a.href = u; else if (a.hasAttribute("data-hide-empty")) a.hidden = true;
    else { a.removeAttribute("target"); a.href = "index.html#pricing"; }
  });
  document.querySelectorAll("[data-link-wrap]").forEach(function (e) { e.hidden = !links[e.getAttribute("data-link-wrap")]; });
  var vals = Object.assign({}, S, { whatsappPretty: S.whatsappNumber ? "+" + S.whatsappNumber.replace(/^(\d{2})(\d{5})(\d+)$/, "$1 $2 $3") : "" });
  document.querySelectorAll("[data-site]").forEach(function (e) { var v = vals[e.getAttribute("data-site")]; if (v) e.textContent = v; });
  document.querySelectorAll("[data-wrap]").forEach(function (e) { e.hidden = !vals[e.getAttribute("data-wrap")]; });
  document.querySelectorAll("img[data-avatar]").forEach(function (img) {
    function ph() { var d = document.createElement("div"); d.className = "avatar-ph"; d.innerHTML = '<img class="ld" src="assets/mark-dark.svg" alt=""><img class="ll" src="assets/mark-light.svg" alt="">'; img.replaceWith(d); }
    if (img.complete && img.naturalWidth === 0) ph(); else img.addEventListener("error", ph);
  });

  /* light or dark: dark unless the visitor picks light */
  (function () {
    var h = document.documentElement, m = document.querySelector('meta[name="theme-color"]'), B = document.querySelectorAll(".theme button");
    function show() { var l = h.getAttribute("data-theme") === "light"; if (m) m.content = l ? "#ffffff" : "#000000"; B.forEach(function (b) { b.setAttribute("aria-pressed", (b.getAttribute("data-set") === "light") === l); }); }
    B.forEach(function (b) { b.addEventListener("click", function () { var k = b.getAttribute("data-set"); if (k === "light") h.setAttribute("data-theme", "light"); else h.removeAttribute("data-theme"); try { localStorage.setItem("theme", k); } catch (e) {} show(); }); });
    show();
  })();

  /* draw the page, and again when the width changes */
  HX.start = function () {
    subs.forEach(function (f) { f(); });
    var w = innerWidth, tm; addEventListener("resize", function () { if (innerWidth === w) return; w = innerWidth; clearTimeout(tm); tm = setTimeout(function () { subs.forEach(function (f) { f(); }); }, 180); });
  };

  /* ---------- the numbers ---------- */
  var D = window.DESK;
  if (D) {
    HX.keys = ["octave", "daybreak", "ridge", "swing", "sbh1", "hsq", "gold4h", "golddaily", "box", "noise", "ibs", "spdip", "monday", "cryptomom", "btc4h", "btc1h", "flows"];
    var dd = HX.dd = function (x) { var c = 0, m = 0, w = 0; for (var i = 0; i < x.length; i++) { c += x[i]; if (c > m) m = c; if (c - m < w) w = c - m; } return -w; };
    HX.day = {};                                   /* daily result of each bot, sized so its own worst drop is 5% */
    HX.keys.forEach(function (k) { var r = D.bots[k].d.map(function (v) { return v / 1e5; }), s = 0.05 / dd(r); HX.day[k] = r.map(function (v) { return v * s; }); });
    HX.mix = function (keys) { var n = D.dates.length, o = new Array(n); for (var i = 0; i < n; i++) { var v = 0; keys.forEach(function (k) { v += HX.day[k][i]; }); o[i] = keys.length ? v / keys.length : 0; } return o; };
    HX.cum = function (x) { var c = 0; return x.map(function (v) { c += v; return c * 100; }); };
    HX.under = function (x) { var c = 0, m = 0; return x.map(function (v) { c += v; if (c > m) m = c; return (c - m) * 100; }); };
    var weeks = function (x) { var o = []; for (var i = 0; i < x.length; i += 5) { var v = 0; for (var j = i; j < Math.min(i + 5, x.length); j++) v += x[j]; o.push(v); } return o; };
    HX.corr = function (a, b) {
      var f = Math.max(D.bots[a].f || 0, D.bots[b].f || 0);   /* only the weeks both bots were tested */
      a = weeks(HX.day[a].slice(f)); b = weeks(HX.day[b].slice(f)); var n = a.length, ma = 0, mb = 0, i; for (i = 0; i < n; i++) { ma += a[i] / n; mb += b[i] / n; }
      var x = 0, y = 0, z = 0; for (i = 0; i < n; i++) { x += (a[i] - ma) * (b[i] - mb); y += (a[i] - ma) * (a[i] - ma); z += (b[i] - mb) * (b[i] - mb); } return x / Math.sqrt(y * z);
    };
    HX.months = function (x) { var m = {}; x.forEach(function (v, i) { var k = D.dates[i].slice(0, 4); m[k] = (m[k] || 0) + v; }); return Object.keys(m).map(function (k) { return m[k]; }); };
    HX.date = function (i) { var d = D.dates[i], M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]; return +d.slice(4) + " " + M[+d.slice(2, 4) - 1] + " 20" + d.slice(0, 2); };
    HX.sim = function (x, runs) {                  /* reshuffle the test's own days, a week at a time, into one new year */
      var seed = 20261210, rnd = function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
      var P = [], lose = 0, dds = [], n = x.length - 5;
      for (var p = 0; p < runs; p++) { var c = 0, m = 0, w = 0, path = []; for (var k = 0; k < 50; k++) { var s = Math.floor(rnd() * n); for (var j = 0; j < 5; j++) { c += x[s + j]; if (c > m) m = c; if (c - m < w) w = c - m; } path.push(c * 100); } P.push(path); if (c < 0) lose++; dds.push(-w * 100); }
      var q = [.05, .25, .5, .75, .95].map(function () { return []; });
      for (var t = 0; t < 50; t++) { var col = P.map(function (a) { return a[t]; }).sort(function (a, b) { return a - b; }); [.05, .25, .5, .75, .95].forEach(function (v, i) { q[i].push(col[Math.floor(v * (runs - 1))]); }); }
      dds.sort(function (a, b) { return a - b; });
      return { q: q, s: P.slice(0, 14), loss: lose / runs * 100, dd: dds[Math.floor(.95 * (runs - 1))] };
    };
  }

  /* ---------- charts ---------- */
  var NS = "http://www.w3.org/2000/svg";
  function el(tag, a, p) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  HX.el = el;
  HX.pct = function (v, d) { var a = Math.abs(v).toFixed(d == null ? (Math.abs(v) < 10 ? 1 : 0) : d); return (v < 0 && +a ? "−" : v > 0 && +a ? "+" : "") + a + "%"; };
  function ticks(lo, hi, n) { var r = (hi - lo) / n, p = Math.pow(10, Math.floor(Math.log10(r))), s = [1, 2, 2.5, 5, 10].map(function (m) { return m * p; }).find(function (v) { return v >= r; }), o = []; for (var v = Math.ceil(lo / s - 1e-9) * s; v <= hi + 1e-9; v += s) o.push(Math.abs(v) < 1e-9 ? 0 : v); return o; }
  function line(a, x, y) { return a.map(function (v, i) { return (i ? "L" : "M") + x(i).toFixed(1) + "," + y(v).toFixed(1); }).join(""); }
  function area(a, b, x, y) { return line(a, x, y) + b.map(function (v, i) { return [v, i]; }).reverse().map(function (p) { return "L" + x(p[1]).toFixed(1) + "," + y(p[0]).toFixed(1); }).join("") + "Z"; }
  /* o: {series:[{v,c,w}], bands:[[lo,hi,opacity]], fill:[array,colour], xt:[[i,label]], h, aria, tip(i), fmt, mark:array} */
  HX.plot = function (host, o) {
    var W = host.clientWidth; if (!W) return;
    host.textContent = "";
    var H = o.h || 260, L = 50, R = 10, T = 10, B = 26, all = [0], n = 0;
    (o.series || []).forEach(function (s) { n = Math.max(n, s.v.length); all.push(Math.min.apply(0, s.v), Math.max.apply(0, s.v)); });
    (o.bands || []).forEach(function (b) { n = Math.max(n, b[0].length); all.push(Math.min.apply(0, b[0]), Math.max.apply(0, b[1])); });
    if (o.fill) { n = Math.max(n, o.fill[0].length); all.push(Math.min.apply(0, o.fill[0]), Math.max.apply(0, o.fill[0])); }
    var lo = Math.min.apply(0, all), hi = Math.max.apply(0, all), pad = (hi - lo) * .06 || 1; if (lo < 0) lo -= pad; if (hi > 0) hi += pad;
    var x = function (i) { return L + (W - L - R) * i / (n - 1); }, y = function (v) { return T + (H - T - B) * (hi - v) / (hi - lo); };
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": o.aria || "" }, host);
    var tk = ticks(lo, hi, 4), dec = tk.some(function (v) { return Math.abs(v - Math.round(v)) > 1e-6; }) ? 1 : 0, fmt = o.fmt || function (v) { return (v < 0 ? "−" : "") + Math.abs(v).toFixed(dec) + "%"; };
    tk.forEach(function (v) { el("line", { x1: L, x2: W - R, y1: y(v), y2: y(v), "class": v ? "g" : "z" }, svg); el("text", { x: L - 10, y: y(v) + 4, "text-anchor": "end" }, svg).textContent = fmt(v); });
    (o.xt || []).forEach(function (t) { el("text", { x: x(t[0]), y: H - 6, "text-anchor": t[0] === 0 ? "start" : t[0] >= n - 1 ? "end" : "middle" }, svg).textContent = t[1]; });
    (o.bands || []).forEach(function (b) { el("path", { d: area(b[0], b[1], x, y), fill: "var(--green)", "fill-opacity": b[2] }, svg); });
    if (o.fill) el("path", { d: area(o.fill[0], o.fill[0].map(function () { return 0; }), x, y), fill: o.fill[1], "fill-opacity": .22 }, svg);
    (o.series || []).forEach(function (s) { el("path", { d: line(s.v, x, y), fill: "none", stroke: s.c, "stroke-width": s.w || 2, "stroke-linejoin": "round", "stroke-opacity": s.o || 1 }, svg); });
    if (o.mark) el("circle", { cx: x(o.mark.length - 1), cy: y(o.mark[o.mark.length - 1]), r: 4.5, fill: "var(--green)", stroke: "var(--card)", "stroke-width": 2 }, svg);
    if (!o.tip) return { x: x, y: y, svg: svg };
    var cr = el("line", { y1: T, y2: H - B, stroke: "var(--ink)", "stroke-opacity": .45, opacity: 0 }, svg), dot = el("circle", { r: 4.5, fill: "var(--green)", stroke: "var(--card)", "stroke-width": 2, opacity: 0 }, svg);
    var tip = document.createElement("div"); tip.className = "tip"; host.appendChild(tip);
    function move(ev) {
      var rc = svg.getBoundingClientRect(), i = Math.max(0, Math.min(n - 1, Math.round(((ev.clientX - rc.left) * W / rc.width - L) / (W - L - R) * (n - 1)))), r = o.tip(i);
      cr.setAttribute("x1", x(i)); cr.setAttribute("x2", x(i)); cr.setAttribute("opacity", 1); dot.setAttribute("cx", x(i)); dot.setAttribute("cy", y(r[1])); dot.setAttribute("opacity", 1);
      tip.textContent = r[0]; tip.classList.add("on"); var half = tip.offsetWidth / 2; tip.style.left = Math.max(half, Math.min(W - half, x(i))) + "px"; tip.style.top = Math.max(50, y(r[1])) + "px";
    }
    function off() { tip.classList.remove("on"); cr.setAttribute("opacity", 0); dot.setAttribute("opacity", 0); }
    svg.addEventListener("pointermove", move); svg.addEventListener("pointerdown", move); svg.addEventListener("pointerleave", off);
    return { x: x, y: y, svg: svg };
  };
  /* Monte Carlo fan: a year of simulated results */
  HX.fan = function (host, m, aria) {
    var st = function (a) { return [0].concat(a); }, q = m.q.map(st), G = "var(--green)";
    HX.plot(host, {
      h: 250, aria: aria, bands: [[q[0], q[4], .12], [q[1], q[3], .14]],
      series: m.s.map(function (a) { return { v: st(a), c: "var(--ink)", w: 1, o: .16 }; }).concat([{ v: q[2], c: G, w: 2.4 }]), mark: q[2],
      xt: [[0, "Today"], [Math.round((q[0].length - 1) / 2), "6 months"], [q[0].length - 1, "1 year"]],
      tip: function (i) { return ["Week " + i + " · " + HX.pct(q[2][i]) + " (" + HX.pct(q[0][i]) + " … " + HX.pct(q[4][i]) + ")", q[2][i]]; }
    });
  };
})();
