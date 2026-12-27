---
title: "Sanctions Gaps, a Mechanical Shark and Open Source Policy"
date: 2025-07-06
description: "A sanctioned scam-hosting operator kept his Big Tech accounts, a film prop explains why you test in real conditions, and the OSI commented on the EU Cybersecurity Act."
tags:
  ["CybersecurityOS", "Cybersecurity", "resilience", "open source", "compliance", "cyber policy"]
categories: ["Cyber Policy and Resilience"]
slug: "cyber-resilience-3-0"
draft: false
images:
  - /posts/os-weekly/images/cyber-resilience-3-0-shark.png
featured_image: /posts/os-weekly/images/cyber-resilience-3-0-shark.png
author: "Michael Tayo"
keywords: "cyber resilience 3.0, sanctions gap cryptocurrency compliance, stress-test mental model cybersecurity, EU Cybersecurity Act open source critique, KYC real-time sanction checks, resilience through redundancy security, open source security policy, Bruce mechanical shark analogy"
faq:
  - q: "What is the stress-test shark?"
    a: "A way to remember why real-world testing matters. Bruce, the 25-foot mechanical shark, ran into trouble in corrosive saltwater. Security controls are the same: test them under the conditions they will face, because a lab hides some failures."
  - q: "Why are sanctions gaps a security problem?"
    a: "More than a month after the US Treasury sanctioned the administrator of Funnull, a provider tied to crypto investment scams, he still had accounts on several large US platforms. If your own checks run once a year, you could be doing business with someone who was sanctioned last month."
  - q: "What did the Open Source Initiative say about the EU Cybersecurity Act?"
    a: "It asked policymakers to recognize how open source works. Security there depends on transparency and community review, so rules written for commercial vendors can put a burden on volunteer maintainers without making anyone safer."
  - q: "What does resilience through redundancy mean in practice?"
    a: "No single failure should leave you blind or stuck. Use more than one detection method, keep a second way to communicate during an incident, and have a backup for your main MFA method."
  - q: "How should security leaders handle sanctions screening?"
    a: "Automate it. Screen against updated lists continuously, build the check into vendor onboarding and renewal, and decide in advance what happens when there is a match."
---

Three stories this week: a sanctioned man with working social media accounts, a mechanical shark, and a letter about European law. All three are about controls that look fine until they're tested.

## Sanctioned, and still logged in

![Big Tech's varied reactions to U.S. Treasury sanctions](/posts/os-weekly/images/bigtech.png)

In May 2025 the US Treasury sanctioned Funnull, a cloud provider linked to a large share of crypto investment scam sites, and its administrator, Liu Lizhi. More than a month later he still had accounts at several US tech companies, including Facebook, GitHub, LinkedIn, PayPal and X ([Krebs on Security](https://krebsonsecurity.com/2025/07/big-techs-mixed-response-to-u-s-treasury-sanctions/)).

**What to do:**

- Automate sanctions screening, and run it whenever the lists change.
- Add the check to vendor onboarding and renewal.
- Decide now what happens on a match: who is told, and what gets switched off.

## What a mechanical shark can teach you about testing

![Bruce the mechanical shark's insights and experiences.](/posts/os-weekly/images/cyber-resilience-3-0-shark.png)

Bruce was a 25-foot mechanical shark built for a film. Then he met saltwater, which corroded him in ways nobody had planned for. [Talos](https://blog.talosintelligence.com/a-message-from-bruce-the-mechanical-shark/) uses him to talk about resilience, and I've borrowed him as a mental model:

- **Test where it will be used.** A backup restore that works in a lab may fail with production data and a tired engineer at 2 a.m.
- **Assume one thing will break.** Have a second way to detect, to communicate and to sign in.
- **Test again after every change.** Last year's result describes last year's system.

## The OSI on the EU Cybersecurity Act

![Feedback on EU Cybersecurity Act by Open Source Initiative](/posts/os-weekly/images/osi.png)

The Open Source Initiative sent the EU its [feedback on the Cybersecurity Act](https://opensource.org/blog/keeping-europe-safe-and-advancing-open-source-osi-provides-feedback-to-the-eu-cybersecurity-act). Its argument is that open source gets its security from transparency and community review, so rules written for commercial vendors don't fit volunteer projects.

You depend on those projects too. Three things you can do:

1. **Know what you use.** Keep a software bill of materials for anything you ship.
2. **Give something back.** Report bugs properly, send fixes, or fund a maintainer you rely on.
3. **Set rules by risk.** Judge a library by how it's maintained and where you use it, whoever publishes it.

My [store](https://cybersecurityos.gumroad.com/?section=Zowh1_lSSKuP8h115QU1Qg%3D%3D) has templates for some of this work. If you'd like the weekly email, [here's where to find it](https://linktr.ee/cybersecurityos), and you can also [buy me a coffee](https://store.cybersecurityos.net/coffee).
