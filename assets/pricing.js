/* Pricing page: buy a bot for $150, or rent one monthly. */
(function () {
  var R = window.RB, $ = function (id) { return document.getElementById(id); };
  function price() {
    var one = $("oneSel"), from = (location.search.match(/[?&]b=([a-z0-9]+)/) || [])[1], keep = one.value || (R.BY[from] ? from : R.RANKED[0].k);
    one.innerHTML = R.RANKED.map(function (b) { return '<option value="' + b.k + '">' + b.name + " · " + b.market + "</option>"; }).join(""); one.value = keep;
    $("oneBuy").href = R.buyLink(R.BY[keep]);
    var rent = $("rentSel"), rk = rent.value || keep;
    rent.innerHTML = one.innerHTML; rent.value = rk;
    $("rentBuy").href = R.rentLink(R.BY[rk]);
  }
  $("oneSel").addEventListener("change", price);
  $("rentSel").addEventListener("change", price);

  HX.onDraw(price);
  HX.start();
})();
