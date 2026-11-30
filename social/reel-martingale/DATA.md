# Reel "Martingale ka darr": data and sources (25 Oct 2026)

**Source:** MT5 Strategy Tester. Harxh's V35 (hv35f), XAUUSD M1, 27 May - 18 Dec 2025, 100% real ticks, $60,000, leverage 1:500, starting lot 5 × 0.01, 35% bounce target.
- **Account figures:** from the MT5 report (`mt5_report_real.png` is the full report, `mt5_report_results_only.png` has the inputs cropped out).
- **Basket figures:** from `reel_stats.py`.
  - It reads the tester journal (`backtests/hv35/y25_legs5.log`).
  - Closes on one side within 5 s count as one basket.
  - Drawdown is each basket's worst floating loss, read from M1 highs and lows.

## Account (MT5 report)
| | |
|---|---|
| Net profit | $92,486.19 ($60,000 -> $152,486.19) |
| Profit factor | 1.50 |
| Max equity drawdown | $40,658.30 (38.25%) |
| Max relative equity drawdown | 49.51% ($36,874) |
| Positions (MT5 "trades") | 108,676; 81.76% in profit. A position here is one leg, not a whole basket |
| Stop-outs | 0 |

## Baskets
| Layers | Baskets | Share | Typical DD | Typical close time | Closed in profit |
|---|---|---|---|---|---|
| 0 | 17,321 | 80.9% | $4 | 1 min | 97.9% |
| 1-2 | 2,593 | 12.1% | $19 | 13 min | 98.3% |
| 3-5 | 971 | 4.5% | $67 | 45 min | 98.5% |
| 6-10 | 419 | 2.0% | $212 | 2 h | 97.1% |
| 11+ | 117 | 0.5% | $1,224 | 8.5 h | 100% |
| **All** | **21,421** | | | | **98.0%** |

**Layered baskets (4,100):**
- 4,028 closed in profit (98.2%).
- 78% closed within 1 hour and 99% within 1 day.
- Typical (median) DD was $31: 90% stayed under $201 and 99% under $2,381.

**Worst basket:** 19 Sep 2025, 45 layers, 7.97 lots.

**Stress test (not in the reel):** 1 of the 12 big-move weeks (3-10 Aug 2026) wiped a $60k account at 0.01 on chacha 3.5.
