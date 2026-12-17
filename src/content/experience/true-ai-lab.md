---
organization: TRUE (Trustworthy and Responsible) AI Lab
parent: Oregon State University
role: Undergraduate Researcher — LLM Reliability & Safety
location: Corvallis, OR
start: 2025-11-01
stack: [PyTorch, Hugging Face, Slurm]
summary:
  problem: "Hardware bit-flips can silently corrupt LLM inference — how robust are models, and what defends them?"
  built: "Robustness evaluations on the lab’s fault-injection harness, run at scale on an A40 Slurm cluster."
  result: "Co-authored a cross-scale resilience manuscript, now under review. Separately, compared 7 defense configurations on Llama-3-8B across 2 bit-flip attack types and 3 benchmarks."
order: 2
---

- Evaluate robustness of Llama-3-8B to hardware bit-flip faults using the lab's fault-injection harness (PyTorch, Hugging Face), run at scale on an A40 Slurm HPC cluster
- Co-authored manuscript on cross-scale model resilience across 8B–32B target models, now under review; contributed experiments, benchmarks and the accuracy-versus-fault-tolerance trade-off analysis
- Separately compared 7 fault-tolerance defense configurations against 2 types of adversarial bit-flip attack (stealth and damage) on 3 benchmarks: GSM8K (math), DROP (reading comprehension) and TriviaQA (trivia)
