/* One bot's page (bot.html?b=sbh1): the key numbers first, then three tabs so nothing runs on and on. */
(function () {
  var R = window.RB, D = window.DESK, $ = function (id) { return document.getElementById(id); };
  var key = (location.search.match(/[?&]b=([a-z0-9]+)/) || [])[1], b = R.BY[key];
  if (!b) { location.replace("index.html#bots"); return; }
  document.title = b.name + " · RENOVAR TECH";
  var NEW = ["sbh1", "gold4h", "spdip", "ibs", "btc1h", "cryptomom"];   /* joined in December 2026 */
  var TABS = [["over", "Overview"], ["proof", "MT5 proof"], ["health", "Health"]];
  var tab = (location.hash.slice(1) in { over: 1, proof: 1, health: 1 }) ? location.hash.slice(1) : "over";
  var shot = best();

  /* a bot opens on its best test: the highest return per year on the account it was tested with */
  function rate(s) { return s.net / s.dep / (s.yrs || 1); }
  function best() { return b.shots.reduce(function (m, s, j) { return rate(s) > rate(b.shots[m]) ? j : m; }, 0); }
  function pct(s) { var p = s.net / s.dep * 100; return (p < 0 ? "−" : "+") + Math.abs(p).toFixed(1) + "%"; }

  function frame() {
    var i = R.RANKED.indexOf(b), prev = R.RANKED[i - 1], next = R.RANKED[i + 1];
    var K = [["2025", b.y[0]], ["2026 so far", b.y[1]], ["Worst drop", b.drop], ["Price", "$" + ((window.SITE || {}).price || "125") + " <small>or $" + ((window.SITE || {}).rentPrice || "10") + "/mo</small>"]];
    var fine = ["These are backtests, not live trading."];
    if (NEW.indexOf(b.k) >= 0) fine.push("This bot joined in December 2026 and has no live record yet.");
    fine.push("Rupee amounts are for a cent account: the tests ran in dollars, and the same numbers are shown in rupees.");
    if (b.market === "Indices" || b.market === "Crypto") fine.push("Many cent accounts don't offer Bitcoin or stock indices, so ask us first.");
    $("botpage").innerHTML =
      '<div class="crumbs"><a href="index.html#bots">' + "← All " + R.BOTS.length + " bots" + "</a><span>" + "Rank " + b.rank + " of " + R.BOTS.length + "</span></div>" +
      '<div class="bhead"><div><h1>' + b.name + '</h1><p class="mk">' + R.markets(b) + "</p></div>" + R.status(b) + "</div>" +
      '<div class="kpis">' + K.map(function (k, j) { return "<div" + (j === 3 ? ' class="pz"' : "") + "><span>" + k[0] + "</span><b>" + k[1] + "</b></div>"; }).join("") + "</div>" +
      '<p class="lede bd">' + b.d + "</p>" +
      '<div class="btn-row buy">' + R.contact(b) + "</div>" +
      '<div class="seg tabs" role="tablist" aria-label="About this bot">' + TABS.map(function (t) { return '<button type="button" role="tab" id="t-' + t[0] + '" aria-controls="panel" data-t="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</div>" +
      '<div id="panel" role="tabpanel"></div>' +
      '<nav class="pn" aria-label="Other bots">' + (prev ? '<a href="bot.html?b=' + prev.k + '"><span>' + "← Rank " + prev.rank + "</span>" + prev.name + "</a>" : "<span></span>") + (next ? '<a class="nx" href="bot.html?b=' + next.k + '"><span>' + "Rank " + next.rank + " →</span>" + next.name + "</a>" : "") + "</nav>" +
      '<p class="fine">' + fine.join(" ") + "</p>";
    $("botpage").querySelectorAll(".tabs button").forEach(function (bt) { bt.addEventListener("click", function () { show(bt.dataset.t, true); }); });
  }

  function show(t, user) {
    tab = t;
    $("botpage").querySelectorAll(".tabs button").forEach(function (bt) { var on = bt.dataset.t === t; bt.setAttribute("aria-selected", on); bt.setAttribute("aria-pressed", on); bt.tabIndex = on ? 0 : -1; });
    $("panel").setAttribute("aria-labelledby", "t-" + t);
    if (user) history.replaceState(null, "", "#" + t);
    ({ over: over, proof: proof, health: health })[t]();
  }

  /* ---------- overview: the warning, every year, every test ---------- */
  function years() {
    if (!b.hist) return "";
    var v = b.hist.map(function (q) { return q[1]; }), hi = Math.max.apply(0, v), lo = Math.min.apply(0, v.concat(0)), sp = hi - lo;
    return '<div class="chart yrbox"><h4>' + "Year by year" + "</h4><p>" + "Profit each year, as a share of the test account." + '</p><ul class="yrs">' + b.hist.map(function (q) {
      var neg = q[1] < 0, a = (Math.min(q[1], 0) - lo) / sp, s = Math.abs(q[1]) / sp;
      return "<li" + (neg ? ' class="neg"' : "") + ' style="--a:' + a.toFixed(3) + ";--s:" + s.toFixed(3) + '"><span>' + q[0] + "</span><i></i><b>" + (neg ? "−" : "+") + Math.abs(q[1]).toFixed(1) + "%</b></li>";
    }).join("") + '</ul><p class="yn">' + b.hn + "</p></div>";
  }
  function over() {
    $("panel").innerHTML = '<div class="know"><b>' + "Good to know" + "</b>" + b.n + "</div>" + years() +
      '<div class="chart"><h4>' + (b.shots.length > 1 ? "Every MetaTrader test" : "The MetaTrader test") + '</h4><table class="tt"><thead><tr><th>' + "Period" + "</th><th>" + "Account" + "</th><th>" + "Profit" + "</th><th>" + "Worst drop" + "</th></tr></thead><tbody>" +
      b.shots.map(function (s, j) { return '<tr><th scope="row"><button type="button" class="lk" data-j="' + j + '">' + s.t + "</button></th><td>" + R.rs(s.dep) + "</td><td>" + (s.net >= 0 ? "+" : "") + R.rs(s.net) + " <small>" + pct(s) + "</small></td><td>" + s.dd + "</td></tr>"; }).join("") +
      '</tbody></table><p class="yn">' + "Tap a period to see its MetaTrader screenshots." + "</p></div>";
    $("panel").querySelectorAll(".lk").forEach(function (bt) { bt.addEventListener("click", function () { shot = +bt.dataset.j; show("proof", true); $("botpage").querySelector(".tabs").scrollIntoView({ behavior: "smooth", block: "start" }); }); });
  }

  /* ---------- proof: one test at a time, its figures and the two MT5 screenshots ---------- */
  function proof() {
    var s = b.shots[shot], pos = s.net >= 0;
    var rows = [["Test account", R.rs(s.dep)], ["Lot size", s.lot], ["Net result", (pos ? "+" : "") + R.rs(s.net, 2)], ["Worst drop", s.dd], ["Trades", s.tr], ["Winning trades", s.win], ["Earned per ₹1 lost", "₹" + s.pf]];
    var al = [b.name + " " + s.t + ": " + "account balance in the MetaTrader 5 Strategy Tester", b.name + " " + s.t + ": " + "results table from the MetaTrader 5 report"];
    $("panel").innerHTML = (b.shots.length > 1 ? '<div class="seg per" role="group" aria-label="' + "Test period" + '">' + b.shots.map(function (q, j) { return '<button type="button" data-j="' + j + '" aria-pressed="' + (j === shot) + '">' + q.t + "</button>"; }).join("") + "</div>" : "") +
      '<dl class="facts grid">' + rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("") + "</dl>" +
      '<button class="paper" type="button"><img alt="' + al[0] + '" src="assets/mt5/' + s.id + '.png" width="1640" height="400"></button>' +
      '<button class="paper" type="button"><img alt="' + al[1] + '" src="assets/mt5/' + s.id + '-report.png" width="1382" height="741" loading="lazy"></button>' +
      '<p class="cap">' + "Straight from MetaTrader 5's Strategy Tester. " + s.q + ". " + "Tap to enlarge." + "</p>";
    $("panel").querySelectorAll(".per button").forEach(function (bt) { bt.addEventListener("click", function () { shot = +bt.dataset.j; proof(); $("panel").querySelector(".per button[data-j='" + shot + "']").focus({ preventScroll: true }); }); });
    $("panel").querySelectorAll(".paper").forEach(function (p, j) { p.addEventListener("click", function () { zoom(p.querySelector("img").src, al[j]); }); });
  }

  /* ---------- health: is it still working, and what could a year look like ---------- */
  function health() {
    var x = D.bots[b.k], loss = x.mc.loss < 1 ? "fewer than 1" : Math.round(x.mc.loss), c = x.h.cone, st = function (a) { return [0].concat(a); }, n = x.h.live.length;
    $("panel").innerHTML = '<div class="duo"><div class="chart"><h4>' + "Is it still healthy?" + "</h4><p>" + "Its latest " + n + " trades, against 2,000 shuffles of the trades before them. Inside the band is normal." + '</p><div class="plot h"></div><div class="key"><span><i></i>' + "Latest " + n + " trades" + '</span><span><i class="b"></i>' + "Normal range" + "</span></div></div>" +
      '<div class="chart"><h4>' + "What could a year look like?" + "</h4><p>" + "A Monte Carlo test: 4,000 simulated years. In " + loss + " of 100 the year ended in a loss; in the rough ones the account fell " + x.mc.dd + "% or more." + '</p><div class="plot m"></div><div class="key"><span><i></i>' + "Middle result" + '</span><span><i class="b"></i>' + "9 in 10 simulated years" + "</span></div></div></div>";
    HX.plot($("panel").querySelector(".plot.h"), { h: 250, aria: b.name + ": " + R.HEALTH[b.health][1], bands: [[st(c[0]), st(c[4]), .12], [st(c[1]), st(c[3]), .14]], series: [{ v: st(x.h.live), c: "var(--green)", w: 2.4 }], mark: st(x.h.live), xt: [[0, "0"], [Math.round(n / 2), Math.round(n / 2) + " trades"], [n, "" + n]],
      tip: function (k) { var v = st(x.h.live)[k]; return ["Trade " + k + " · " + HX.pct(v) + " (" + HX.pct(st(c[0])[k]) + " … " + HX.pct(st(c[4])[k]) + ")", v]; } });
    HX.fan($("panel").querySelector(".plot.m"), x.mc, b.name + ": " + "range of 4,000 simulated years");
  }

  function zoom(src, alt) { var d = $("zoom"); d.querySelector("img").src = src; d.querySelector("img").alt = alt; d.showModal(); }
  $("zoom").addEventListener("click", function (e) { if (e.target === this || e.target.closest("button")) this.close(); });

  frame();
  HX.onDraw(function () { show(tab); });   /* redraws the charts when the width changes */
  HX.start();
})();
