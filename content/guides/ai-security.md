---
title: "AI Security: AI-SPM, Agent Security, and AI Incident Response"
seo_title: "AI Security Guide: AI-SPM, Agents, and Incident Response"
description: "Securing AI systems in production: AI security posture management (AI-SPM), securing AI agents, AI-driven attacks, and AI incident response."
callout: "AI-SPM, securing AI agents, and AI incident response."
date: 2026-12-13
lastmod: 2026-12-13
author: "Michael Tayo"
related_guides: ["/guides/zero-trust", "/guides/cybersecurity-careers"]
sections:
  - heading: "Secure AI systems in production"
    intro: "Start here if you're responsible for AI systems your company already runs."
    posts:
      - path: "/posts/ai-devsecops/ai-spm-101-ai-security-posture-management"
        note: "What AI-SPM is and how to continuously assess, monitor, red team, and guard production AI systems."
      - path: "/posts/ai-devsecops/security-architecture-ai-native-businesses"
        note: "Mapping the attack surface of businesses built on agents, MCP integrations, APIs, and autonomous workflows."
  - heading: "Secure AI agents"
    posts:
      - path: "/posts/ai-devsecops/enterprise-agentic-security-architecture"
        note: "Identity, least privilege, MCP governance, guardrails, autonomy levels, and observability for AI agents."
      - path: "/posts/ai-devsecops/ai-agent-implementation-playbook"
        note: "A 30-day plan to take an AI agent from prototype to production, including evals and shadow mode."
  - heading: "When AI is part of the incident"
    posts:
      - path: "/posts/ai-devsecops/hugging-face-breach-ai-incident-response"
        note: "An AI agent breached Hugging Face, and frontier AI tools refused to help analyze it. Why IR plans need a self-hosted model."
      - path: "/posts/ai-devsecops/nist-cisa-nsa-si-incident-response-key-practices"
        note: "NIST, NSA, and CISA's 10 key practices for incidents where the agent itself is the incident."
      - path: "/posts/ai-devsecops/gpt-red-self-improvement-robustness"
        note: "What OpenAI's automated red-teamer means for prompt injection defense."
  - heading: "AI as a security tool"
    posts:
      - path: "/posts/ai-devsecops/cloudflare-vulnerability-harness-security-audit-skill"
        note: "What Cloudflare's AI vulnerability discovery harness teaches AppSec teams."
      - path: "/posts/os-weekly/aws-security-agent-overview"
        note: "AWS Security Agent: on-demand penetration tests, threat models, and code review."
      - path: "/posts/os-weekly/top-5-claude-ai-use-cases-startup-cybersecurity-2026"
        note: "Five practical Claude use cases for startup security teams, from code scanning to agentic SOC workflows."
      - path: "/posts/os-weekly/spectra-overview-claude-ai-security"
        note: "SPECTRA, an open-source CLI that turns Trivy, Semgrep, and Nessus output into ranked findings."
---

AI security covers two different jobs: securing the AI systems your company runs, and using AI in your own security work. This guide covers both, starting with production systems because that's where the risk already is.
