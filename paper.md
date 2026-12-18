# When does a trend reserve pay off?

**Question.** If workers take several minutes to become available, does adding a short-term trend estimate reduce dropped requests enough to justify the extra worker time?

**Design.** Three synthetic 120-minute workloads, three policies and ten actuation delays (1–10 minutes) produce 90 paired simulation rows. Each run starts with three workers at $0.12 per worker-hour. The inputs are identical across policies within a workload. Ramps has two triangular surges on a wavy background. Step adds 224 requests/min for 43 minutes. Flash adds 310 requests/min for three minutes every 28 minutes.

**Accounting.** One worker serves 60 requests/minute. At minute t, available workers equal the target calculated at t minus the lag, or the initial pool during startup. Requests above current capacity are discarded. Targets round up to whole workers, minimum one. Fixed holds the initial pool. Last sample uses observed demand D(t). Trend reserve uses D(t) plus lag times the positive part of the slope over up to three prior minutes. Minute zero uses zero slope. Changes in both directions experience the same lag. Cost equals total active worker-minutes times hourly price divided by 60.

## Four-minute lag

Each cell gives rejected requests and simulated cost in USD.

| Trace | Fixed | Last sample | Trend reserve |
| --- | ---: | ---: | ---: |
| Ramps | 2,265 / 0.720 | 1,131 / 0.598 | 271 / 0.682 |
| Step | 3,905 / 0.720 | 811 / 0.606 | 747 / 0.668 |
| Flash | 2,760 / 0.720 | 4,202 / 0.436 | 3,842 / 0.620 |

On Ramps the reserve avoids 860 rejections for $0.084 over Last sample. Its break-even value per avoided rejection is about $0.000098. On Step that rises to $0.000969 for just 64 avoided rejections. Flash bursts end before new workers arrive. The fixed pool serves more requests there, although it costs more. A low rejection target may justify a warm pool even with no forecasting.

**Limits.** These deterministic examples demonstrate mechanisms, not production forecasts. No random sampling or statistical significance is implied. The model ignores queues, retries, partial minutes, quotas, startup billing and scale-down cooldowns. It assumes uniform requests and instantaneous measurements. A useful next test would replay anonymized traffic from several real services with separate training and evaluation periods.
