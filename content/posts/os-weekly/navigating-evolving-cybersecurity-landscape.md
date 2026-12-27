---
title: "Fake CAPTCHAs, Knowing Your Own Network, and the 2025 Cyber Executive Order"
date: 2025-06-15
images:
  - /posts/os-weekly/images/adtech.png
featured_image: /posts/os-weekly/images/adtech.png
description: "How fake CAPTCHAs feed a malicious ad network, why a repeatable process beats a clever one, and what the industry said about the June 2025 executive order."
tags: ["Cybersecurity", "disinformation", "adtech", "strategy", "policy", "CybersecurityOS"]
categories: ["Threat Intelligence", "Cyber Policy and Resilience"]
slug: "navigating-evolving-cybersecurity-landscape"
draft: false
author: "Michael Tayo"
keywords: "dark adtech fake CAPTCHAs disinformation, cybersecurity self-awareness repeatable processes, Trump cybersecurity executive order industry reaction, public-private cybersecurity collaboration, digital advertising ecosystem threats, vulnerability assessment framework, security posture continuous improvement"
faq:
  - q: "How are disinformation actors using fake CAPTCHAs?"
    a: "They route visitors through a malicious ad network known as VexTrio. A fake CAPTCHA asks the visitor to click Allow, which turns on browser notifications. Those are then used to send scam alerts and links. The same infrastructure helped pro-Russian disinformation get past social media moderation."
  - q: "What does self-awareness mean in cybersecurity?"
    a: "Knowing your own environment: what you run, what normal looks like and where the weak points are. Regular internal checks and a repeatable process for fixing what they find are how you get there."
  - q: "What were the main criticisms of the June 2025 cybersecurity executive order?"
    a: "Reviewers agreed that federal standards needed updating. Their concerns were about delivery: too little detail on implementation, unclear funding and no obvious enforcement."
  - q: "What is a repeatable security process and why does it matter?"
    a: "A written cycle of assessing, fixing and checking that any trained team member can run. Without one, results depend on who is on shift, and the knowledge leaves when that person does."
  - q: "How should security teams respond to malicious ad networks?"
    a: "Block browser notification prompts by policy, filter known malicious ad domains at the DNS layer, and check your own websites for injected redirects. Teach staff that a real CAPTCHA never asks them to allow notifications."
---

Three topics this week: an ad network that runs on fake CAPTCHAs, a reminder to know your own environment, and early reactions to the new executive order on cybersecurity.

## The ad network behind fake CAPTCHAs

![Dark AdTech Example](/posts/os-weekly/images/adtech.png)

A web page asks you to click "Allow" to prove you're human. What you've allowed is browser notifications, and soon your screen fills with fake virus warnings.

[Krebs on Security](https://krebsonsecurity.com/2025/06/inside-a-dark-adtech-empire-fed-by-fake-captchas/) traced this to a network called VexTrio, which passes visitors through a chain of domains before showing them a scam. Researchers found that a pro-Russian disinformation campaign used the same infrastructure to get its links past social media moderation.

**What to do:**

- Turn off browser notification prompts by policy. Few people need them at work.
- Filter known malicious ad domains at the DNS layer.
- Check your own websites, especially WordPress, for redirects you didn't add.

## Know your own environment

![Embracing Self-Awareness and Repeatable Processes](/posts/os-weekly/images/process.png)

[Talos](https://blog.talosintelligence.com/know-thyself-know-thy-environment/) makes a point that's easy to agree with and easy to put off: you can't defend an environment you don't know. Start with a process that someone else could run without you.

1. **Assess.** Scan on a schedule and keep the asset list current.
2. **Fix.** Use the same rules every time to decide what gets fixed first and by when.
3. **Check.** Confirm that the fix worked, and note what slowed you down.

It doesn't need to be clever. It needs to give the same result whoever is on shift.

## Reactions to the executive order

![Policy Initiatives and Public-Private Collaboration](/posts/os-weekly/images/public-private-policy-collaboration.png)

[SecurityWeek](https://www.securityweek.com/industry-reactions-to-trump-cybersecurity-executive-order-feedback-friday/) collected responses to President Trump's cybersecurity executive order. Most people agreed that federal standards needed an update. Their doubts were about delivery: how agencies would implement it, who would pay, and how anyone would measure progress.

Those are fair questions for your own policies too. If a policy doesn't name an owner, a budget and a way to tell whether it's working, it will be hard to act on.

## If you're building a career

Pick one of these and make something from it. Write a one-page process for handling a malicious notification report, or map the redirects on a compromised test site. A small finished project gives you something to talk about in an interview.

If this was useful, [CybersecurityOS](https://linktr.ee/cybersecurityos) has the rest, and you can [buy me a coffee](https://store.cybersecurityos.net/coffee).
