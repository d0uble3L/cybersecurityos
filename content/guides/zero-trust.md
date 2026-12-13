---
title: "Zero Trust and Identity Security: A Practitioner's Guide"
seo_title: "Zero Trust and Identity Security Guide"
description: "Hands-on zero trust and identity security: set up Cloudflare's free Zero Trust plan, secure non-human identities, and defend against social engineering."
callout: "hands-on zero trust setup, non-human identity, and identity-based attacks."
date: 2026-12-13
lastmod: 2026-12-13
author: "Michael Tayo"
related_guides: ["/guides/ai-security", "/guides/grc-audit-readiness"]
sections:
  - heading: "Build it: zero trust on a $0 budget"
    intro: "A hands-on series that sets up Cloudflare One's free plan end to end, the way you'd do it for a homelab or a small team."
    posts:
      - path: "/posts/security/cloudflare-one-free-plan-zero-trust-part-1"
        note: "Enroll a device, set up device profiles, choose split or full tunnel, and lock apps to enrolled devices."
  - heading: "Identity is the perimeter"
    intro: "Zero trust only works if you know every identity that can reach your systems, including the ones that aren't people."
    posts:
      - path: "/posts/security/what-is-non-human-identity"
        note: "What non-human identities are, why they now outnumber human accounts, and how to start securing them."
      - path: "/posts/ai-devsecops/enterprise-agentic-security-architecture"
        note: "Identity, least privilege, and MCP governance for AI agents, plus a 30-day plan."
  - heading: "What attackers do instead"
    intro: "When the network is locked down, attackers go after people and help desks."
    posts:
      - path: "/posts/os-weekly/scattered-spider-social-engineering-defense"
        note: "How Scattered Spider caused major damage without writing an exploit, and the simple controls that stop it."
---

Zero trust gets sold as a product. In practice it's a set of decisions: who and what is allowed to connect, from which device, to which app, and how you check that every time.

This guide starts with a working setup you can build for free, then covers the identity problems that decide whether it holds up.
