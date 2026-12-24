/* Home page: the top six, and one table to compare every bot. Each bot has its own page (bot.html?b=...). */
(function () {
  var R = window.RB, $ = function (id) { return document.getElementById(id); };
  function page(b) { return "bot.html?b=" + b.k; }

  /* ---------- the first screen: the six best ---------- */
  function board() {
    $("board").innerHTML = '<div class="bh">' + "Top 6 of our " + R.BOTS.length + " bots" + "<span>" + "Backtest results" + "</span></div>" + R.TOP.map(function (b) {
      return '<a class="cell" href="' + page(b) + '"><span class="nm">' + b.name + "</span>" + R.spark(b.k) + '<span class="mk">' + R.markets(b) + '</span><span class="ys"><span>2025 <b>' + b.y[0] + "</b></span><span>2026 <b>" + b.y[1] + "</b></span></span></a>";
    }).join("") + '<div class="bf"><b>' + "Ranked by profit against worst drop," + "</b> " + "among bots tested in both 2025 and 2026. Tested on small lots, from 0.01." + ' <a href="#bots">Compare all ' + R.BOTS.length + "</a></div>";
  }

  /* ---------- compare: one short row per bot ---------- */
  var mkt = "All", by = "rank", S = window.SITE || {};
  var PRICE = "$" + (S.price || "125") + " <small>or $" + (S.rentPrice || "10") + "/mo</small>";
  function n(v) { return v === "–" ? -1e9 : parseFloat(v.replace("+", "")); }   /* not tested sorts last */
  var SORT = {
    rank: ["Best overall", function (a, b) { return a.rank - b.rank; }],
    y26: ["2026 profit", function (a, b) { return n(b.y[1]) - n(a.y[1]); }],
    y25: ["2025 profit", function (a, b) { return n(b.y[0]) - n(a.y[0]); }],
    drop: ["Smallest drop", function (a, b) { return parseFloat(a.drop) - parseFloat(b.drop); }]
  };

  function controls() {
    var c = $("cmpctl"); if (c.dataset.done) return; c.dataset.done = 1;
    var chips = document.createElement("div"); chips.className = "chips"; chips.setAttribute("role", "group"); chips.setAttribute("aria-label", "Market");
    ["All"].concat(R.MARKETS).forEach(function (m) {
      var k = m === "All" ? R.BOTS.length : R.BOTS.filter(function (b) { return b.market === m; }).length, bt = document.createElement("button");
      bt.type = "button"; bt.dataset.m = m; bt.innerHTML = m + " <small>" + k + "</small>";
      bt.addEventListener("click", function () { mkt = m; table(); });
      chips.appendChild(bt);
    });
    var lab = document.createElement("label"); lab.className = "sortby"; lab.innerHTML = "<span>Sort</span>";
    var sel = document.createElement("select"); sel.id = "sortsel";
    Object.keys(SORT).forEach(function (k) { var o = document.createElement("option"); o.value = k; o.textContent = SORT[k][0]; sel.appendChild(o); });
    sel.addEventListener("change", function () { by = sel.value; table(); });
    lab.appendChild(sel); c.appendChild(chips); c.appendChild(lab);
  }
  function table() {
    controls();
    $("cmpctl").querySelectorAll(".chips button").forEach(function (bt) { bt.setAttribute("aria-pressed", bt.dataset.m === mkt); });
    var list = R.BOTS.filter(function (b) { return mkt === "All" || b.market === mkt; }).sort(SORT[by][1]);
    var head = '<div class="cr ch" aria-hidden="true"><span class="rk">#</span><span>Bot</span><span class="v">2025</span><span class="v">2026</span><span class="v"><span class="lg">Worst </span>drop</span><span class="v sc">Price</span><span></span></div>';
    $("cmp").innerHTML = head + list.map(function (b) {
      var h = R.HEALTH[b.health], warn = b.health === "Good" ? "" : ' · <span class="st ' + h[0] + '">' + R.ICON[h[0]] + h[1] + "</span>";
      return '<a class="cr" href="' + page(b) + '"><span class="rk">' + b.rank + '</span><span class="who"><span class="nm">' + b.name + '</span><span class="sub">' + R.markets(b) + warn + '</span></span>' +
        '<span class="v">' + b.y[0] + '</span><span class="v">' + b.y[1] + '</span><span class="v">' + b.drop + '</span><span class="v sc pr2"><span class="pbox">' + PRICE + '</span></span><span class="go" aria-hidden="true">' + R.ICON.chev + "</span></a>";
    }).join("") +
      '<div class="more"><p><b>' + "Want a different bot?" + "</b> " + "These are our best " + R.BOTS.length + ". We have more for gold, indices, crypto and currencies. Ask us and we'll send their tests." + '</p><a class="btn btn-wa" target="_blank" rel="noopener" href="' + HX.wa("Hi, I'd like to see your other bots.") + '">' + R.IC.wa + "<span>" + "Ask for more bots" + "</span></a></div>";
  }

  HX.onDraw(function () { board(); table(); });
  HX.start();

  /* old links: #bot-ridge opened a bot here, and results, portfolio and pricing used to be on this page */
  var OLD = { results: "#bots", portfolio: "portfolio.html", pricing: "pricing.html", moneyback: "pricing.html#moneyback", five: "pricing.html", learn: "faq.html" };
  function hash() {
    var h = location.hash.slice(1); if (!h) return;
    if (/^bot-/.test(h)) { location.replace(R.BY[h.slice(4)] ? "bot.html?b=" + h.slice(4) : "#bots"); return; }
    if (OLD[h]) location.replace(OLD[h]);
  }
  hash(); addEventListener("hashchange", hash);
})();
