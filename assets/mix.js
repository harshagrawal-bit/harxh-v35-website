/* Mix page: switch bots on and off and see them share one account. */
(function () {
  var R = window.RB, S = window.SITE || {}, $ = function (id) { return document.getElementById(id); };
  var sel = HX.keys.slice(), tab = "grow", cache = {};
  function desk() {
    R.toggles($("pick"), sel, function (k) { var i = sel.indexOf(k); if (i >= 0) { if (sel.length === 1) return; sel.splice(i, 1); } else sel = HX.keys.filter(function (q) { return q === k || sel.indexOf(q) >= 0; }); desk(); });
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
      var h = '<div class="scroll"><table class="mx" style="min-width:' + Math.max(640, 120 + sel.length * 88) + 'px"><thead><tr><th></th>' + sel.map(function (k) { return "<th scope=\"col\">" + R.BY[k].name + "</th>"; }).join("") + "</tr></thead><tbody>";
      sel.forEach(function (a) { h += '<tr><th scope="row">' + R.BY[a].name + "</th>" + sel.map(function (b) { if (a === b) return '<td style="background:var(--mist);color:var(--dim)">1</td>'; var c = HX.corr(a, b); return '<td style="background:color-mix(in srgb,var(--green) ' + Math.round(Math.min(.5, Math.abs(c) * 1.1 + .04) * 100) + '%,transparent)">' + (c < -0.005 ? "−" : "") + Math.abs(c).toFixed(2) + "</td>"; }).join("") + "</tr>"; });
      v.innerHTML = h + '</tbody></table></div><p class="say">' + "1 means two bots win and lose in the same weeks. 0 means they have nothing to do with each other, which is what you want in a mix." + "</p>";
    } else {
      var id = sel.join(), m = cache[id] = cache[id] || HX.sim(x, 1000), lo = m.loss < 1 ? "Fewer than 1" : Math.round(m.loss);
      v.innerHTML = '<div class="plot"></div><div class="key"><span><i></i>' + "Middle result" + '</span><span><i class="b"></i>' + "9 in 10 simulated years" + '</span></div><p class="say">' + ("1,000 simulated years, made by reshuffling past weeks. " + lo + " in 100 ended in a loss, and the rough ones fell " + m.dd.toFixed(1) + "% or more. It can only replay the past: if the market changes, it won't know.") + "</p>";
      HX.fan(v.querySelector(".plot"), m, "Range of 1,000 simulated years for the selected bots");
    }
  }

  HX.onDraw(desk);
  HX.start();
})();
