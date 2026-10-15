---
organization: Mibanco
parent: Credicorp
role: Artificial Intelligence Intern
location: Lima, Peru
start: 2026-06-15
end: 2026-09-15
stack: [Databricks, Python, SQL, Azure AI Speech]
summary:
  problem: "Recorded customer audio had to become structured, usable data for production workflows."
  built: "A parallelized audio-ingestion and speech-to-text pipeline on Databricks with Azure AI Speech, plus a prototype LLM interpretation layer over the transcripts."
  result: "Cut end-to-end runtime from 7 min per request (20 min under load) to a stable 5 min. Transcription was partially adopted on real customer calls at Peru’s largest microfinance bank; rollout paused for other priorities."
order: 1
---

- Built a parallelized audio-ingestion and speech-to-text pipeline on Databricks (Python, SQL) using Azure AI Speech, at Peru's largest microfinance bank; partially adopted on real customer calls, with the rollout paused for other priorities
- Cut end-to-end pipeline runtime from 7 minutes per request, degrading to 20 minutes under concurrent load, to a stable 5 minutes independent of load — by parallelizing the concurrent work and restructuring the code rather than adding compute
- Prototyped LLM-based interpretation of transcribed speech, evaluating Azure AI models on output quality, cost, and workflow fit
- Closed the internship by validating the team's proposed single sign-on architecture — one Microsoft Entra ID login shared by two web apps, one embedded in the other — with a runnable proof of concept (Next.js front ends, a mock identity provider, two APIs validating the same JWT) and attack and isolation tests; surfaced missing tenant, scope and framing checks and presented it as the design to carry toward production
- Coordinated the AI team's project planning while automating routine engineering tasks with LLM-assisted tooling
