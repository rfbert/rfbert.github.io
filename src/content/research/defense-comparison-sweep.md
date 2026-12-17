---
title: Comparing bit-flip defenses on Llama-3-8B
lab: TRUE (Trustworthy and Responsible) AI Lab, Oregon State University
role: Experiments and analysis
start: 2026-01-01
statusLabel: Unpublished — internal study
summary:
  problem: "Published fault-tolerance defenses are each evaluated on their own terms, so there is no side-by-side answer to which one to reach for."
  built: "A 42-cell comparison: 7 defense configurations against 2 bit-flip attack classes across 3 benchmarks."
  result: "All 42 cells completed. Separately, analyzing the existing Llama-3-8B results of CSMR, the manuscript’s draft-model defense, showed that every fault CSMR detected was also corrected — so the failures that remain are detection failures, not repair failures."
order: 2
---

Published defenses against bit-flip attacks are each evaluated on their own benchmark, under their own fault model, so there is no honest answer to the question *which one should I use?* The team set the evaluation priorities; I ran the comparison: **7 defense configurations × 2 attack classes (damage and stealth) × 3 benchmarks (GSM8K, DROP, TriviaQA)**, swept across flip counts from 0 to 50 — 42 evaluation cells, on Llama-3-8B.

**What CSMR's results show.** Separately from the sweep, I analyzed the existing Llama-3-8B results of CSMR, the manuscript's draft-model defense, under the same damage and stealth attacks. Every fault CSMR detected was also corrected. That means the repair step is not where the losses are — every answer that comes back wrong is a *detection* failure. The losses are in the early-warning signal, not in recovery.

**Where CSMR goes blind.** In those CSMR results, the stealth attack bites hardest at *low* flip counts and recovers as flips accumulate, which is the opposite of the intuition. In that low-flip regime accuracy collapses while CSMR's detection stays near zero. The distinctive failure is output that is fluent, confident, and wrong — text that reads perfectly normally, produces no disagreement between draft and target, and therefore raises no alarm. That is the target for a better signal.

Getting there meant recovering legacy fault records from a superseded cluster path and verifying that the recovered flip records reproduce bit-for-bit through the new pipeline, so old results stayed comparable; identifying two correctness bugs in the shared evaluation runner and drafting a fix for review; and correcting the cohort methodology — conditioning failure analysis on samples the model answered correctly with no faults injected, which retracted a preliminary cross-attack result that turned out to be entirely baseline model error.
