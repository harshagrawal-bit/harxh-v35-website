/* Pricing page: one price, $125 a bot. */
(function () {
  var R = window.RB, $ = function (id) { return document.getElementById(id); };
  function price() {
    var one = $("oneSel"), from = (location.search.match(/[?&]b=([a-z0-9]+)/) || [])[1], keep = one.value || (R.BY[from] ? from : R.BOTS[0].k);
    one.innerHTML = R.BOTS.map(function (b) { return '<option value="' + b.k + '">' + b.name + " · " + b.market + "</option>"; }).join(""); one.value = keep;
    $("oneBuy").href = R.buyLink(R.BY[keep]);
  }
  $("oneSel").addEventListener("change", price);

  HX.onDraw(price);
  HX.start();
})();
