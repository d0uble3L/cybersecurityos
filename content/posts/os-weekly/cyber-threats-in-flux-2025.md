---
title: "Stark Industries, Salesforce Data Theft and Proton Mail: Who Are You Trusting?"
slug: "cyber-threats-in-flux-2025"
date: 2025-09-14
images:
  - /posts/os-weekly/images/cyber-summer-2025.png
featured_image: /posts/os-weekly/images/cyber-summer-2025.png
description: "A sanctioned hosting company changed its name and kept running, the FBI warned about Salesforce data theft, and Proton Mail suspended two journalists. What each says about third-party trust."
tags:
  [
    "CybersecurityOS",
    "Cybersecurity",
    "Threat Intelligence",
    "Risk Management",
    "Adaptive Frameworks",
    "Cyber Leadership",
  ]
categories: ["Threat Intelligence", "Leadership"]
draft: false
author: "Michael Tayo"
keywords: "adaptive cybersecurity framework, bulletproof hosting sanctions evasion, supply chain identity attacks 2025, Proton Mail privacy compliance, threat intelligence sharing, strategic risk alignment, cyber agility, FBI Salesforce data theft warning"
faq:
  - q: "How did Stark Industries evade EU sanctions?"
    a: "The EU sanctioned the bulletproof host and its owners in May 2025. News of the sanctions leaked about 12 days early, and the company moved its network to a new brand, the.hosting, under a Dutch company called WorkTitans BV. Service continued with little disruption."
  - q: "What is a 3-step adaptive cybersecurity framework?"
    a: "Monitor continuously and share what you learn with peers. Tie security spending to the business decisions that create the risk. Write clear policies on privacy and legal requests, and tell people about them before an incident."
  - q: "Why did the FBI warn about Salesforce environments?"
    a: "Two groups were stealing Salesforce data for extortion. UNC6040 phoned employees and talked them into approving a malicious connected app. UNC6395 used OAuth tokens stolen from the Salesloft Drift integration. Neither needed a flaw in Salesforce itself."
  - q: "What cybersecurity threats defined summer 2025?"
    a: "Cisco Talos pointed to supply chain and identity attacks more than ransomware or AI. The Salesforce thefts fit that pattern, since both came through trusted access."
  - q: "How does the Proton Mail incident relate to cybersecurity governance?"
    a: "Proton suspended two accounts used by journalists after a CERT reported misuse, then restored them after a public outcry. Any provider that acts on outside reports needs a clear review and appeal process, and its customers need a backup way to communicate."
---

This week's three stories are about trust in somebody else's platform: a hosting company under sanctions, a CRM and an email provider.

## A sanctioned host changed its name and kept going

![Evasion of EU sanctions by Bulletproof Host Stark Industries](/posts/os-weekly/images/eu-sactions-2025.png)

The EU sanctioned Stark Industries Solutions and its owners in May 2025 for supporting Russian cyber operations. The news leaked about 12 days early, and the company used the time. Its network moved to a new brand, the.hosting, under a Dutch company called WorkTitans BV. [Krebs on Security](https://krebsonsecurity.com/2025/09/bulletproof-host-stark-industries-evades-eu-sanctions/) has the full trail.

**What to do:** A block list built on company names goes stale the day a company rebrands. Track network ranges and AS numbers as well, and check them again after a sanctions announcement.

## The FBI warned about Salesforce data theft

The FBI published indicators for two groups stealing data from Salesforce customers ([The Hacker News](https://thehackernews.com/2025/09/fbi-warns-of-unc6040-and-unc6395.html)). UNC6040 phones employees, poses as IT support, and talks them into approving a malicious connected app. UNC6395 used OAuth tokens stolen from the Salesloft Drift integration.

![Cybersecurity challenges during summer vacation season](/posts/os-weekly/images/cyber-summer-2025.png)

Both used access that Salesforce had been told to trust. That matches [Talos's summary of the summer](https://blog.talosintelligence.com/beaches-and-breaches/), which put supply chain and identity attacks ahead of ransomware and AI.

**What to do:** List every app connected to your Salesforce and remove the ones nobody can explain. Limit who can approve new ones. Teach your help desk that IT will never ask anyone to approve an app over the phone.

<!-- markdownlint-disable MD034 -->

{{< cta eyebrow="From the store" title="Leadership OS" button="See Leadership OS" url="https://store.cybersecurityos.net/l/cybersecurity-leadership-os" secondary="About membership" secondaryURL="/membership/" >}}
The mental models I use for running a security team, setting priorities and explaining risk.
{{< /cta >}}

## Proton Mail suspended two journalists

Proton suspended two accounts used by journalists who were reporting on suspected North Korean hackers, after a CERT told it the accounts were being misused. It restored them after a public outcry ([The Intercept](https://theintercept.com/2025/09/12/proton-mail-journalist-accounts-suspended/)).

**What to do:** If your company acts on abuse reports, decide who reviews them, how fast, and how someone appeals. If you depend on one provider for sensitive contact, set up a second channel now.

## A three-step way to use this

1. **Monitor and share.** Watch third-party access the way you watch user accounts. When you see something new, tell your peers and your ISAC.
2. **Tie security to business decisions.** A new integration, a new supplier or a new market changes your exposure. Ask to be in the room when those are decided.
3. **Say what you'll do in advance.** Write down how you handle legal requests, abuse reports and customer data. Tell staff and customers before they need to ask.

## Also worth reading

- Tesla's board chair called the debate over Elon Musk's $1 trillion pay package "a little bit weird" ([TechCrunch](https://techcrunch.com/2025/09/13/tesla-board-chair-calls-debate-over-elon-musks-1t-pay-package-a-little-bit-weird/)).

If you're trying to get into the field, [Cyber Launchpad OS](https://cybersecurityos.gumroad.com/l/cyber-launchpad-os) is the plan I put together for that.

**Tools I use:** [Hypefury](https://hypefury.com/?via=trilltayo) for scheduling posts and [Carrd](https://try.carrd.co/trilltayo) for landing pages. These are affiliate links, so I may earn a commission if you sign up.
