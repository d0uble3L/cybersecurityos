---
title: "Threat Model Copilot"
date: 2026-12-07
description: "A Claude-powered kit that turns a 15-minute design intake into a first-pass threat model, with a risk score that routes each design to the right level of security review."
draft: false
weight: 1
aliases: ["/docs/toolkits/threat-model-copilot/"]
tagline: "A first-pass threat model for every design doc, in minutes."
audience: "Security engineering and AppSec leaders"
priceFrom: "$79"
gumroad: "https://cybersecurityos.gumroad.com/l/threat-model-copilot"
problem: "Most security teams can't review every design before it ships. Threat Model Copilot changes who does the first pass: a developer fills in a short design intake, Claude produces a draft threat model, and a 0–10 risk score decides who reviews it. Security spends its time on the risky designs and starts from a full draft instead of a blank page."
steps:
  - title: "Design intake"
    text: "About 15 minutes: data classification, authentication, authorization, internet exposure, third parties and, for AI features, what the model can do."
  - title: "AI threat model"
    text: "A Claude Project with the kit's instructions and prompt chain produces threats tied to specific components, with unknowns listed as open questions."
  - title: "Risk-routed review"
    text: "The score sends each design to self-service (0–3), async review (4–6) or a live design review (7–10)."
tiers:
  - name: "Core"
    price: "$79"
    summary: "Everything you need to run AI-assisted threat models."
    features:
      - "Design intake template"
      - "Claude Project instructions and prompt chain"
      - "Pattern library: patterns 1–10"
      - "Full worked example"
      - "Threat model register"
  - name: "Pro"
    price: "$149"
    summary: "Roll it out as a self-service review program."
    featured: true
    features:
      - "Everything in Core"
      - "Patterns 11–25, including LLM/RAG and AI agents"
      - "90-day rollout playbook"
      - "Ticket templates"
      - "Coverage tracker for reporting to leadership"
---

| Included                                                               | Core ($79) | Pro ($149) |
| ---------------------------------------------------------------------- | :--------: | :--------: |
| Start Here guide                                                       |     ✓      |     ✓      |
| Design Intake Template                                                 |     ✓      |     ✓      |
| Claude Project Instructions                                            |     ✓      |     ✓      |
| Prompt Chain                                                           |     ✓      |     ✓      |
| Pattern Library: Core (patterns 1–10)                                  |     ✓      |     ✓      |
| Worked Example                                                         |     ✓      |     ✓      |
| Threat Model Register (tracker)                                        |     ✓      |     ✓      |
| Pattern Library: Pro (patterns 11–25, including LLM/RAG and AI agents) |            |     ✓      |
| Rollout Playbook                                                       |            |     ✓      |
| Ticket Templates                                                       |            |     ✓      |
| Coverage Tracker                                                       |            |     ✓      |
