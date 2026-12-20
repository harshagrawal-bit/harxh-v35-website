/* Home page: the bots, the portfolio builder, pricing. All figures come from the MT5 reports shown on the page.
   Test amounts are shown in rupees, number for number, for cent accounts; the tests themselves ran in dollars. Prices stay in dollars. */
(function () {
  var S = window.SITE || {}, D = window.DESK, $ = function (id) { return document.getElementById(id); };
  var GOLD = { c: "", t: "Gold" }, NAS = { c: "nas", t: "Nasdaq 100" }, BTC = { c: "btc", t: "Bitcoin" };
  var REAL = "Real tick data", ONE = "1-minute data";

  var BOTS = [
    { k: "octave", name: "Gold Octave", mk: [GOLD], y: ["+16.9%", "+15.4%"], drop: "6.2%",
      hist: [[2018, 1.1], [2019, 3.7], [2020, 13.0], [2021, 13.4], [2022, 13.5], [2023, 22.1], [2025, 16.9], [2026, 15.4]], hn: "2018 is only November and December. 2024 is missing because only its first two weeks were tested. 2018 to 2023 used 1-minute data, which is less exact than real ticks.",
      d: "Several small gold strategies in one bot. Each waits for price to break a recent high or low, joins the move, and locks in profit quickly.",
      n: "Its latest 100 trades earned less than usual, so its health shows as below range. It still made money in that stretch.",
      shots: [{ t: "2018 – 19", id: "octave-2018-19", lot: "0.01", dep: 10000, net: 483.71, pf: "1.17", win: "71.5%", tr: 874, dd: "6.2%", q: ONE, yrs: 1.2 }, { t: "2020 – 23", id: "octave-2020-23", lot: "0.01", dep: 10000, net: 6216.58, pf: "2.02", win: "84.2%", tr: 3030, dd: "4.4%", q: ONE + ", to 12 January 2024", yrs: 4 }, { t: "2025", id: "octave-2025", lot: "0.01", dep: 10000, net: 1690.09, pf: "2.91", win: "85.6%", tr: 550, dd: "2.9%", q: REAL }, { t: "2026", id: "octave-2026", lot: "0.01", dep: 10000, net: 1544.80, pf: "4.29", win: "90.3%", tr: 453, dd: "1.5%", q: REAL }] },
    { k: "daybreak", name: "Gold Daybreak", mk: [GOLD], y: ["+6.8%", "+25.9%"], drop: "2.1%",
      d: "Trades gold when price reaches yesterday's high or low. Every trade has a fixed stop, and most are closed within the hour.",
      n: "It takes small, fast profits, so it needs a low-spread account and a VPS. A slow connection will earn less than the test.",
      shots: [{ t: "2025", id: "daybreak-2025", lot: "0.10", dep: 10000, net: 683.74, pf: "1.43", win: "82.8%", tr: 198, dd: "2.1%", q: REAL }, { t: "2026", id: "daybreak-2026", lot: "0.10", dep: 10000, net: 2587.89, pf: "3.24", win: "86.8%", tr: 197, dd: "1.2%", q: REAL }] },
    { k: "ridge", name: "Gold Ridge", mk: [GOLD], y: ["+36.1%", "+54.5%"], drop: "6.8%",
      hist: [[2018, 2.9], [2019, 4.3], [2020, 11.4], [2021, 8.7], [2022, 12.4], [2023, 10.1], [2024, 13.0], [2025, 36.1], [2026, 54.5]], hn: "2018 starts in August. 2018 to 2024 used 1-minute data, which is less exact than real ticks.",
      d: "Waits for gold to break its highest or lowest price of about three weeks, then follows it with a hard stop and three profit targets.",
      n: "It trades rarely. Weeks can pass with no trades at all, which is normal for this bot.",
      shots: [{ t: "2018 – 23", id: "ridge-2018-23", lot: "0.01 – 0.02", dep: 5000, net: 2496.62, pf: "2.59", win: "83.0%", tr: 909, dd: "2.8%", q: ONE + ", to 17 January 2024", yrs: 5.4 }, { t: "2024", id: "ridge-2024", lot: "0.01 – 0.02", dep: 5000, net: 648.62, pf: "2.49", win: "82.1%", tr: 156, dd: "3.8%", q: ONE }, { t: "2025", id: "ridge-2025", lot: "0.01 – 0.02", dep: 5000, net: 1804.47, pf: "2.94", win: "80.9%", tr: 225, dd: "4.8%", q: REAL }, { t: "2026", id: "ridge-2026", lot: "0.01 – 0.02", dep: 5000, net: 2725.46, pf: "5.70", win: "91.1%", tr: 237, dd: "6.8%", q: REAL }] },
    { k: "swing", name: "Swing Breaker", mk: [{ c: "", t: "Gold" }], y: ["+77.3%", "+200.4%"], drop: "16.4%",
      d: "Two gold engines in one bot. One follows breaks of the hourly turning points, the other trades sharp V-shaped turns on the 15-minute chart.",
      n: "This is version 2, which replaced the first Swing Breaker in December 2026. January to April 2025 lost a little. Quiet gold years were not fully tested, so start at the smallest lot.",
      shots: [{ t: "Jan – Apr 2025", id: "swing-1", lot: "0.01", dep: 1000, net: -26.87, pf: "0.97", win: "64.6%", tr: 519, dd: "16.4%", q: REAL, yrs: 0.33 }, { t: "May – Aug 2025", id: "swing-2", lot: "0.01", dep: 1000, net: 133.44, pf: "1.19", win: "72.6%", tr: 409, dd: "6.6%", q: REAL, yrs: 0.33 }, { t: "Sep – Dec 2025", id: "swing-3", lot: "0.01", dep: 1000, net: 666.03, pf: "1.62", win: "74.6%", tr: 441, dd: "5.0%", q: REAL, yrs: 0.33 }, { t: "2026", id: "swing-4", lot: "0.01", dep: 1000, net: 2004.11, pf: "1.43", win: "71.8%", tr: 1292, dd: "13.4%", q: REAL }] },
    { k: "sbh1", name: "SB H1", mk: [{ c: "", t: "Gold" }], y: ["+22.5%", "+62.2%"], drop: "3.9%",
      d: "Trades gold just before it reaches an hourly high or low. Every trade has a $5 hard stop, a close trailing stop and a one-hour limit.",
      n: "It needs a lively gold market. In our own check of quiet 2023 it made about nothing. It often wins and loses in the same weeks as Swing Breaker.",
      shots: [{ t: "2025", id: "sbh1-1", lot: "0.01", dep: 1000, net: 225.32, pf: "1.36", win: "71.8%", tr: 464, dd: "3.9%", q: REAL }, { t: "2026", id: "sbh1-2", lot: "0.01", dep: 1000, net: 621.79, pf: "1.80", win: "66.7%", tr: 459, dd: "2.7%", q: REAL }] },
    { k: "hsq", name: "HS Quality", mk: [{ c: "", t: "Gold" }], y: ["+11.5%", "+14.0%"], drop: "6.2%",
      hist: [[2019, -1.6], [2020, -1.5], [2021, 1.4], [2022, -1.2], [2023, 3.4], [2024, -0.5], [2025, 11.5], [2026, 14.0]], hn: "2026 uses real ticks. 2019 to 2025 used 1-minute data, which is less exact.",
      d: "Trades a head-and-shoulders style break, but only with the trend on five timeframes and only when the spread is tiny next to the stop. It aims for three times its risk.",
      n: "A strong-trend bot. From 2019 to 2024 it went almost nowhere; nearly all the profit came in 2025 and 2026. It can lose many trades in a row.",
      shots: [{ t: "2019 – 2026", id: "hsq-1", lot: "0.01 – 0.08", dep: 10000, net: 2838.15, pf: "1.35", win: "48.2%", tr: 738, dd: "6.2%", q: ONE, yrs: 7.96 }, { t: "2026", id: "hsq-2", lot: "0.01 – 0.05", dep: 10000, net: 1479.15, pf: "1.71", win: "30.9%", tr: 175, dd: "3.2%", q: REAL }] },
    { k: "gold4h", name: "Gold 4H Breaker", mk: [{ c: "", t: "Gold" }], y: ["+17.7%", "+32.1%"], drop: "2.8%",
      d: "Places an order at the nearest 4-hour high or low and rides the break with a tight trailing stop.",
      n: "Its latest trades were weaker than usual, so its health shows Watch. Its small exits need a low-spread account.",
      shots: [{ t: "2025", id: "gold4h-1", lot: "0.01", dep: 1000, net: 176.56, pf: "2.38", win: "84.1%", tr: 195, dd: "2.8%", q: REAL }, { t: "2026", id: "gold4h-2", lot: "0.01", dep: 1000, net: 321.35, pf: "2.96", win: "86.8%", tr: 197, dd: "2.2%", q: REAL }] },
    { k: "golddaily", name: "Gold Daily Breaker", mk: [{ c: "", t: "Gold" }], y: ["+28.1%", "+73.5%"], drop: "11.2%",
      hist: [[2018, -0.5], [2019, -2.7], [2020, 10.9], [2021, 5.7], [2022, 1.4], [2023, 6.6], [2024, 16.9], [2025, 28.1], [2026, 73.5]], hn: "2018 to 2025 used 1-minute data, which is less exact than real ticks.",
      d: "A slow bot. It trades breaks of daily highs and lows, gives each trade room, and closes after five days at most.",
      n: "Only about 30 trades a year, and one trade can risk 30 to 50 on a 1,000 account. 2018 and 2019 lost a little, and most of the profit came from 2024 on.",
      shots: [{ t: "2018 – 25", id: "golddaily-1", lot: "0.01", dep: 1000, net: 663.47, pf: "1.48", win: "52.9%", tr: 240, dd: "10.2%", q: ONE, yrs: 8.00 }, { t: "2026", id: "golddaily-2", lot: "0.01", dep: 1000, net: 734.71, pf: "2.65", win: "69.2%", tr: 26, dd: "11.2%", q: REAL }] },
    { k: "box", name: "Red/Black Box", mk: [GOLD, BTC], y: ["+15.8%", "+18.9%"], drop: "13.4%",
      hist: [[2024, 2.0], [2025, 30.7], [2026, 32.3]], hn: "Gold only. 2024 used 1-minute data, which is less exact than real ticks.",
      d: "Trades breakouts on gold, and on Bitcoin buys when a failed breakout comes back. It holds for a day or two behind a trailing stop.",
      n: "Our newest bot, and its rules were tuned on these same years. On a ₹5,000 account at half the risk, the 2026 gold test made only ₹385.",
      shots: [{ t: "Gold 2024 – 25", id: "box-gold-2024-25", lot: "0.05 – 1.31", dep: 50000, net: 14031.81, pf: "1.33", win: "40.8%", tr: 191, dd: "13.4%", q: ONE, yrs: 2 }, { t: "Gold 2025", id: "box-gold-2025", lot: "0.05 – 0.76", dep: 50000, net: 15343.88, pf: "1.72", win: "43.8%", tr: 89, dd: "9.8%", q: REAL }, { t: "Gold 2026", id: "box-gold-2026", lot: "0.01 – 0.34", dep: 50000, net: 16130.22, pf: "2.10", win: "42.7%", tr: 68, dd: "8.2%", q: REAL }] },
    { k: "noise", name: "Noise NAS100", mk: [NAS], y: ["+11.9%", "+9.6%"], drop: "11.3%",
      hist: [[2018, 20.9], [2019, -2.1], [2020, 1.2], [2021, 7.8], [2022, 17.6], [2023, 13.6], [2024, 5.1], [2025, 11.9], [2026, 9.6]], hn: "2018 to 2023 are our own simulation of the same rules on 1-minute prices, after trading costs. 2024, which starts in February, and later years are from the MetaTrader test below.",
      d: "Trades the Nasdaq 100 during the US session only. It steps in when price moves further than a normal day would, and is always flat by the close.",
      n: "It loses more often than it wins: 4 winning trades out of 10. The wins are bigger than the losses, so it needs patience.",
      shots: [{ t: "2024 – 2026", id: "noise-2024-26", lot: "0.37 – 0.71", dep: 10000, net: 2881.68, pf: "1.26", win: "40.0%", tr: 608, dd: "11.3%", q: ONE }] },
    { k: "ibs", name: "Index IBS", mk: [{ c: "", t: "Nasdaq 100" }, { c: "btc", t: "S&P 500" }], y: ["+24.0%", "+20.3%"], drop: "14.1%",
      hist: [[2023, 6.2], [2024, 10.0], [2025, 24.0], [2026, 20.3]], hn: "2023 starts in June. Half Nasdaq, half S&P 500. Real ticks cover 2026 only.",
      d: "Buys the Nasdaq 100 and S&P 500 just before the close on weak days, and sells at the next day's close.",
      n: "It only buys, so a long falling market hurts it. Its latest drop was deeper than normal, which is why its health shows as below range.",
      shots: [{ t: "Nasdaq 2023 – 26", id: "ibs-1", lot: "0.10", dep: 1000, net: 958.23, pf: "1.58", win: "54.8%", tr: 166, dd: "14.1%", q: ONE + ", real ticks for 2026", yrs: 3.40 }, { t: "S&P 500 2023 – 26", id: "ibs-2", lot: "0.14", dep: 1000, net: 250.13, pf: "1.60", win: "60.8%", tr: 158, dd: "7.1%", q: ONE + ", real ticks for 2026", yrs: 3.40 }] },
    { k: "spdip", name: "S&P Dip Buyer", mk: [{ c: "", t: "S&P 500" }], y: ["+5.9%", "+10.0%"], drop: "3.9%",
      hist: [[2023, -1.7], [2024, 6.9], [2025, 5.9], [2026, 10.0]], hn: "2023 starts in July. Real ticks cover 2026 only.",
      d: "Buys short dips in the S&P 500 while the long trend is up, and sells when price recovers. It uses a well-known public rule.",
      n: "Only 41 trades in the whole test, so the numbers can still change a lot.",
      shots: [{ t: "2023 – 26", id: "spdip-1", lot: "0.14", dep: 1000, net: 211.17, pf: "3.09", win: "87.8%", tr: 41, dd: "3.9%", q: ONE + ", real ticks for 2026", yrs: 3.40 }] },
    { k: "monday", name: "Monday Dip", mk: [{ c: "", t: "S&P 500" }], y: ["+2.7%", "+1.6%"], drop: "2.4%",
      hist: [[2020, 1.0], [2021, 0.0], [2022, 0.2], [2023, 1.6], [2024, 4.3], [2025, 2.7], [2026, 1.6]], hn: "2020 starts in late February. All years used 1-minute data.",
      d: "Buys the S&P 500 on Monday after a weak week, with a fixed stop, and sells by Thursday's close.",
      n: "A small add-on, not a main bot: about nine trades a year and 58 in the whole test.",
      shots: [{ t: "2020 – 26", id: "monday-1", lot: "0.30 – 1.51", dep: 10000, net: 1183.86, pf: "2.02", win: "56.9%", tr: 58, dd: "2.4%", q: ONE, yrs: 6.80 }] },
    { k: "cryptomom", name: "Crypto Momentum", mk: [{ c: "", t: "Bitcoin" }, { c: "btc", t: "Ethereum" }], y: ["+7.8%", "+11.6%"], drop: "7.6%",
      hist: [[2020, 17.2], [2021, 5.5], [2022, 1.9], [2023, 6.9], [2024, 9.6], [2025, 7.8], [2026, 11.6]], hn: "Half Bitcoin, half Ethereum, at 0.5% risk a trade. All years used 1-minute data.",
      d: "Follows strong three-day moves in Bitcoin and Ethereum when they agree with the longer trend. Fixed stop, closed after four days.",
      n: "It loses more often than it wins: about 37 winning trades in 100. The wins are bigger, so it needs patience.",
      shots: [{ t: "Bitcoin 2020 – 26", id: "cryptomom-1", lot: "0.01 – 0.48", dep: 10000, net: 8618.99, pf: "1.76", win: "37.3%", tr: 308, dd: "7.5%", q: ONE, yrs: 7.00 }, { t: "Ethereum 2020 – 26", id: "cryptomom-2", lot: "0.20 – 11.76", dep: 10000, net: 7297.22, pf: "1.59", win: "36.8%", tr: 304, dd: "7.6%", q: ONE, yrs: 7.00 }] },
    { k: "btc4h", name: "BTC 4H Breaker", mk: [{ c: "", t: "Bitcoin" }], y: ["–", "+14.4%"], drop: "2.5%",
      d: "Places an order at the nearest 4-hour high or low in Bitcoin and follows the break with a tight trailing stop.",
      n: "Tested in MetaTrader on 2026 only. It needs a low Bitcoin spread, about $6 to $10; a wider spread can remove the profit.",
      shots: [{ t: "2026", id: "btc4h-1", lot: "0.01", dep: 1000, net: 143.82, pf: "2.13", win: "89.2%", tr: 370, dd: "2.5%", q: REAL }] },
    { k: "btc1h", name: "BTC 1H Scalper", mk: [{ c: "", t: "Bitcoin" }], y: ["–", "+16.2%"], drop: "1.2%",
      d: "The fast version of BTC 4H Breaker. It trades hourly highs and lows and takes small, quick profits.",
      n: "Tested in MetaTrader on 2026 only. Most trades last seconds, so it needs a low spread and a VPS.",
      shots: [{ t: "2026", id: "btc1h-1", lot: "0.01", dep: 1000, net: 162.35, pf: "1.96", win: "86.4%", tr: 707, dd: "1.2%", q: REAL }] },
    { k: "flows", name: "FX Flows", mk: [{ c: "", t: "Currencies" }], y: ["+4.8%", "+4.6%"], drop: "20.6%",
      hist: [[2023, 14.3], [2024, 8.6], [2025, 4.8], [2026, 4.6]], hn: "2023 starts in July. Average of the five pairs, each on its own ₹1,000 account. Real ticks cover 2026 only.",
      d: "Trades the big currency orders that arrive at set times: the month-end London fix and Tokyo payment days. Five dollar pairs.",
      n: "Its latest trades are near the bottom of its normal range. Each pair trades only once or twice a month, except USDJPY.",
      shots: [{ t: "USDJPY 2018 – 26", id: "flows-1", lot: "0.10", dep: 1000, net: 1357.0, pf: "1.21", win: "51.9%", tr: 1360, dd: "20.6%", q: ONE + ", real ticks for 2026", yrs: 8.40 }, { t: "GBPUSD 2023 – 26", id: "flows-2", lot: "0.10", dep: 1000, net: 483.3, pf: "1.97", win: "59.8%", tr: 82, dd: "14.7%", q: ONE + ", real ticks for 2026", yrs: 3.40 }, { t: "AUDUSD 2023 – 26", id: "flows-3", lot: "0.10", dep: 1000, net: 238.5, pf: "1.53", win: "58.5%", tr: 82, dd: "7.7%", q: ONE + ", real ticks for 2026", yrs: 3.40 }, { t: "NZDUSD 2023 – 26", id: "flows-4", lot: "0.10", dep: 1000, net: 102.4, pf: "1.26", win: "51.2%", tr: 82, dd: "9.4%", q: ONE + ", real ticks for 2026", yrs: 3.40 }, { t: "USDCAD 2023 – 26", id: "flows-5", lot: "0.10", dep: 1000, net: 305.44, pf: "1.65", win: "54.9%", tr: 82, dd: "8.6%", q: ONE + ", real ticks for 2026", yrs: 3.40 }] }
  ];
  var GROUP = {"octave": "Gold", "noise": "US indices", "cryptomom": "Crypto", "flows": "Currencies"};   /* heading above the first bot of each market */
  var TOP = ["golddaily", "hsq", "sbh1", "noise", "cryptomom", "btc4h"];   /* shown at the top of the page */
  var BY = {}; BOTS.forEach(function (b) { BY[b.k] = b; });

  var ICON = {
    good: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.5"/><path d="M5 8.2l2.1 2.1L11 6.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    warn: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.8l6.6 12H1.4L8 1.8z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 6.4v3.4M8 11.8v.1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    bad: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.5"/><path d="M8 4.8v6M5.4 8.4L8 11l2.6-2.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chev: '<svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2.5 5l4.5 4.5L11.5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    tick: '<svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2.5 7.4l3 3 6-6.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  var HEALTH = { Good: ["good", "On track"], Warning: ["warn", "Watch"], Off: ["bad", "Below range"] };
  function rs(v, d) { return (v < 0 ? "−₹" : "₹") + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function buyLink(b) { return S.razorpay || HX.wa("Hi, I want to buy " + b.name + " ($" + (S.price || "125") + ")."); }

  var IC = { wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.3z"/></svg>' };
  function contact(b) {   /* buy, try, ask: shown inside every bot */
    var A = ' target="_blank" rel="noopener" href="';
    return '<a class="btn btn-y"' + A + buyLink(b) + '">' + ("Buy for $" + S.price) + '</a><a class="btn btn-a"' + A + HX.wa("Hi, I want the 7-day free demo of " + b.name + ".") + '">' + "Free demo" + '</a><a class="btn btn-wa"' + A + HX.wa("Hi, I have a question about " + b.name + ".") + '">' + IC.wa + "WhatsApp</a>";
  }

  /* ---------- hero board ---------- */
  function board() {
    $("board").innerHTML = '<div class="bh">' + "Six of our " + BOTS.length + " bots" + "<span>" + "Backtest results" + "</span></div>" + TOP.map(function (k) { return BY[k]; }).map(function (b) {
      return '<a class="cell" href="#bot-' + b.k + '"><span class="nm">' + b.name + "</span>" + spark(b.k) + '<span class="mk">' + b.mk.map(function (m) { return '<i class="' + m.c + '"></i>' + m.t; }).join(" ") + '</span><span class="ys"><span>2025 <b>' + b.y[0] + "</b></span><span>2026 <b>" + b.y[1] + "</b></span></span></a>";
    }).join("") + '<div class="bf"><b>' + "Tested on small lots, from 0.01." + "</b> " + "You can scale up: profit and drops grow together." + ' <a href="#results">See all ' + BOTS.length + " bots</a></div>";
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
      if (GROUP[b.k]) { var gh = document.createElement("h3"); gh.className = "grp"; gh.textContent = GROUP[b.k]; host.appendChild(gh); }
      host.appendChild(de); if (de.open) body(b, de.querySelector(".body"));
    });
  }
  /* a bot opens on its best test: the highest return per year on the account it was tested with */
  function rate(s) { return s.net / s.dep / (s.yrs || 1); }
  function best(b) { return b.shots.reduce(function (m, s, j) { return rate(s) > rate(b.shots[m]) ? j : m; }, 0); }
  /* bots tested for more than two years get a bar per year */
  function years(b) {
    if (!b.hist) return "";
    var v = b.hist.map(function (q) { return q[1]; }), hi = Math.max.apply(0, v), lo = Math.min.apply(0, v.concat(0)), sp = hi - lo;
    return '<div class="chart yrbox"><h4>' + "Year by year" + "</h4><p>" + "Profit each year, as a share of the test account." + '</p><ul class="yrs">' + b.hist.map(function (q) {
      var n = q[1] < 0, a = (Math.min(q[1], 0) - lo) / sp, s = Math.abs(q[1]) / sp;
      return '<li' + (n ? ' class="neg"' : "") + ' style="--a:' + a.toFixed(3) + ";--s:" + s.toFixed(3) + '"><span>' + q[0] + '</span><i></i><b>' + (n ? "−" : "+") + Math.abs(q[1]).toFixed(1) + "%</b></li>";
    }).join("") + '</ul><p class="yn">' + b.hn + "</p></div>";
  }
  function body(b, host) {
    var x = D.bots[b.k], i = b.k in pickShot ? pickShot[b.k] : best(b), s = b.shots[i], pos = s.net >= 0;
    var rows = [["Test account", rs(s.dep)], ["Lot size", s.lot], ["Net result", (pos ? "+" : "") + rs(s.net, 2)], ["Worst drop", s.dd], ["Trades", s.tr], ["Winning trades", s.win], ["Earned per ₹1 lost", "₹" + s.pf]];
    var loss = x.mc.loss < 1 ? "fewer than 1" : Math.round(x.mc.loss);
    host.innerHTML = '<div class="side"><p>' + b.d + '</p><dl class="facts">' + rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("") + '</dl><div class="know"><b>' + "Good to know" + "</b>" + b.n + '</div><div class="btn-row">' + contact(b) + '</div></div><div class="main">' + years(b) + '<div><div class="shotbar"><div class="seg" role="group" aria-label="' + "Test period" + '"></div></div><button class="paper" type="button"><img alt=""></button><button class="paper" type="button"><img alt=""></button><p class="cap"></p></div><div class="duo"><div class="chart"><h4>' + "Is it still healthy?" + "</h4><p>" + "Its latest " + x.h.live.length + " trades, against 2,000 shuffles of the trades before them. Inside the band is normal." + '</p><div class="plot h"></div><div class="key"><span><i></i>' + "Latest " + x.h.live.length + " trades" + '</span><span><i class="b"></i>' + "Normal range" + '</span></div></div><div class="chart"><h4>' + "What could a year look like?" + "</h4><p>" + ("A Monte Carlo test: 4,000 simulated years. In " + loss + " of 100 the year ended in a loss; in the rough ones the account fell " + x.mc.dd + "% or more.") + '</p><div class="plot m"></div><div class="key"><span><i></i>' + "Middle result" + '</span><span><i class="b"></i>' + "9 in 10 simulated years" + "</span></div></div></div></div>";
    var seg = host.querySelector(".seg");
    b.shots.forEach(function (q, j) { var bt = document.createElement("button"); bt.type = "button"; bt.textContent = q.t; bt.setAttribute("aria-pressed", j === i); bt.addEventListener("click", function () { pickShot[b.k] = j; body(b, host); host.querySelectorAll(".seg button")[j].focus({ preventScroll: true }); }); seg.appendChild(bt); });
    var im = host.querySelectorAll(".paper img"), pa = host.querySelectorAll(".paper"), al = [b.name + " " + s.t + ": " + "account balance in the MetaTrader 5 Strategy Tester", b.name + " " + s.t + ": " + "results table from the MetaTrader 5 report"];
    ["", "-report"].forEach(function (e, j) { im[j].src = "assets/mt5/" + s.id + e + ".png"; im[j].alt = al[j]; im[j].width = j ? 1382 : 1640; im[j].height = j ? 741 : 400; pa[j].addEventListener("click", function () { zoom(im[j].src, al[j]); }); });
    host.querySelector(".cap").textContent = "Straight from MetaTrader 5's Strategy Tester. " + s.q + ". Click to enlarge.";
    var c = x.h.cone, st = function (a) { return [0].concat(a); };
    HX.plot(host.querySelector(".plot.h"), { h: 250, aria: b.name + ": " + HEALTH[x.h.s][1], bands: [[st(c[0]), st(c[4]), .12], [st(c[1]), st(c[3]), .14]], series: [{ v: st(x.h.live), c: "var(--green)", w: 2.4 }], mark: st(x.h.live), xt: [[0, "0"], [Math.round(x.h.live.length / 2), Math.round(x.h.live.length / 2) + " trades"], [x.h.live.length, "" + x.h.live.length]],
      tip: function (k) { var v = st(x.h.live)[k]; return ["Trade " + k + " · " + HX.pct(v) + " (" + HX.pct(st(c[0])[k]) + " … " + HX.pct(st(c[4])[k]) + ")", v]; } });
    HX.fan(host.querySelector(".plot.m"), x.mc, b.name + ": " + "range of 4,000 simulated years");
  }
  function zoom(src, alt) { var d = $("zoom"); d.querySelector("img").src = src; d.querySelector("img").alt = alt; d.showModal(); }
  $("zoom").addEventListener("click", function (e) { if (e.target === this || e.target.closest("button")) this.close(); });

  /* ---------- portfolio builder ---------- */
  var sel = ["hsq", "golddaily", "noise", "spdip", "cryptomom", "flows"], tab = "grow", cache = {};
  function toggles(host, arr, cb, cls) {
    host.textContent = "";
    BOTS.forEach(function (b) { var bt = document.createElement("button"); bt.type = "button"; bt.setAttribute("aria-pressed", arr.indexOf(b.k) >= 0); bt.innerHTML = (cls ? "" : ICON.tick) + "<span>" + b.name + "</span>"; bt.addEventListener("click", function () { cb(b.k); }); host.appendChild(bt); });
  }
  function desk() {
    toggles($("pick"), sel, function (k) { var i = sel.indexOf(k); if (i >= 0) { if (sel.length === 1) return; sel.splice(i, 1); } else sel = HX.keys.filter(function (q) { return q === k || sel.indexOf(q) >= 0; }); desk(); });
    var all = document.createElement("button"); all.type = "button"; all.className = "all"; all.textContent = sel.length < BOTS.length ? "Select all " + BOTS.length : "Back to six"; all.addEventListener("click", function () { sel = sel.length < BOTS.length ? HX.keys.slice() : ["hsq", "golddaily", "noise", "spdip", "cryptomom", "flows"]; desk(); }); $("pick").appendChild(all);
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
      var h = '<div class="scroll"><table class="mx" style="min-width:' + Math.max(640, 120 + sel.length * 88) + 'px"><thead><tr><th></th>' + sel.map(function (k) { return "<th scope=\"col\">" + BY[k].name + "</th>"; }).join("") + "</tr></thead><tbody>";
      sel.forEach(function (a) { h += '<tr><th scope="row">' + BY[a].name + "</th>" + sel.map(function (b) { if (a === b) return '<td style="background:var(--mist);color:var(--dim)">1</td>'; var c = HX.corr(a, b); return '<td style="background:color-mix(in srgb,var(--green) ' + Math.round(Math.min(.5, Math.abs(c) * 1.1 + .04) * 100) + '%,transparent)">' + (c < -0.005 ? "−" : "") + Math.abs(c).toFixed(2) + "</td>"; }).join("") + "</tr>"; });
      v.innerHTML = h + '</tbody></table></div><p class="say">' + "1 means two bots win and lose in the same weeks. 0 means they have nothing to do with each other, which is what you want in a mix." + "</p>";
    } else {
      var id = sel.join(), m = cache[id] = cache[id] || HX.sim(x, 1000), lo = m.loss < 1 ? "Fewer than 1" : Math.round(m.loss);
      v.innerHTML = '<div class="plot"></div><div class="key"><span><i></i>' + "Middle result" + '</span><span><i class="b"></i>' + "9 in 10 simulated years" + '</span></div><p class="say">' + ("1,000 simulated years, made by reshuffling past weeks. " + lo + " in 100 ended in a loss, and the rough ones fell " + m.dd.toFixed(1) + "% or more. It can only replay the past: if the market changes, it won't know.") + "</p>";
      HX.fan(v.querySelector(".plot"), m, "Range of 1,000 simulated years for the selected bots");
    }
  }

  /* ---------- pricing ---------- */
  var pack = ["hsq", "golddaily", "noise", "cryptomom", "flows"];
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
