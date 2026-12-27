---
title: "Brokerage Phishing, UAT-7237 and the ERMAC Leak: Three Lessons for Defenders"
date: 2025-08-17
draft: false
tags: ["CybersecurityOS", "APT", "Threat Intelligence", "Frameworks", "Cyber Leadership"]
categories: ["Threat Intelligence", "Frameworks"]
description: "Phishing crews moved from bank cards to brokerage accounts, an APT group settled into Taiwanese web hosts, and a banking trojan leaked its own source code. What each one means for your defenses."
slug: "cyber-threats-reimagined-2025"
images:
  - /posts/os-weekly/images/cyber-threats-reimagined-2025.png
featured_image: /posts/os-weekly/images/cyber-threats-reimagined-2025.png
author: "Michael Tayo"
keywords: "APT groups 2025, UAT-7237 Taiwan web hosting attack, mobile phishing brokerage accounts, ERMAC 3.0 banking trojan, ramp and dump scheme, advanced persistent threats framework, cybersecurity agile defense posture"
faq:
  - q: "What is UAT-7237 and who does it target?"
    a: "UAT-7237 is a Chinese-speaking APT group that Cisco Talos described in August 2025. It has been active since at least 2022 and targets web hosting infrastructure in Taiwan, aiming for long-term access. Talos assesses that it is probably a subgroup of UAT-5918."
  - q: "How did phishing crews target brokerage accounts in 2025?"
    a: "They phished usernames, passwords and one-time codes by text message, took over many brokerage accounts, and used them together to buy a thinly traded stock. That pushed the price up, the criminals sold their own shares, and the price collapsed. Codes sent by text, phone call or push approval can all be phished this way. A hardware security key cannot."
  - q: "What happened with the ERMAC 3.0 source code?"
    a: "Hunt.io found the full source code for the ERMAC 3.0 Android banking trojan in an open directory. The code showed a hardcoded JWT secret, a static admin token, default root credentials and an admin panel that let anyone register."
  - q: "What is the assess, adopt, integrate framework?"
    a: "Assess which assets matter most and how attackers would reach them. Adopt controls that cover more than one failure, from phishing-resistant sign-in to monitoring. Integrate by getting security and business owners to agree on priorities and by training junior staff on live cases."
---

Three stories from this week look unrelated. One is about stock fraud, one about espionage and one about a criminal's own server. In each of them, somebody trusted a thing they hadn't checked.

## Phishing crews moved to brokerage accounts

![Mobile phishing targeting brokerage accounts](/posts/os-weekly/images/mobilephishing25.png)

Phishing groups that used to load stolen bank cards into mobile wallets have shifted to brokerage customers, because US banks made it harder to enroll a card. [Krebs on Security](https://krebsonsecurity.com/2025/08/mobile-phishers-target-brokerage-accounts-in-ramp-and-dump-cashout-scheme/) describes how the scheme works:

1. A text message says your brokerage account is suspended and links to a fake sign-in page.
2. The page collects your username and password, then the one-time code.
3. The attackers use many hijacked accounts at once to buy a thinly traded stock, which drives up the price.
4. They sell the shares they already held, and the price collapses. The victims are left with the losses.

**What to do:** Text codes, phone calls and push approvals can all be relayed in real time. Use a hardware security key wherever your broker supports one, and do the same for your own staff and customers. Never sign in from a link in a message.

## UAT-7237 is settling into Taiwanese web hosts

![UAT-7237 attacks Taiwanese web hosting infrastructure](/posts/os-weekly/images/uat7237.png)

[Cisco Talos](https://blog.talosintelligence.com/uat-7237-targets-web-hosting-infra/) described a Chinese-speaking group it calls UAT-7237, active since at least 2022 and focused on web hosting companies in Taiwan. Talos thinks it is a subgroup of UAT-5918, with some different habits. It gets in through known flaws in internet-facing servers, plants few web shells, and stays connected with SoftEther VPN and RDP. Much of its tooling is open source with small changes.

**What to do:** Patch what faces the internet first. Then look for remote access software nobody approved, because a legitimate VPN client won't trip a malware alert. If you rely on a hosting provider, ask how they would spot one.

## ERMAC's operators left their own door open

![ERMAC V3.0 banking trojan source code leak.](/posts/os-weekly/images/ermac.png)

Hunt.io found the complete source code for ERMAC 3.0, an Android banking trojan, sitting in an open directory. [The Hacker News](https://thehackernews.com/2025/08/ermac-v30-banking-trojan-source-code.html) lists what was inside: a hardcoded JWT secret, a static admin token, default root credentials, and an admin panel that let anyone register an account. The malware targets more than 700 banking, shopping and crypto apps.

**What to do:** Defenders can use those mistakes to find and block live ERMAC servers. Then check your own systems for the same four problems. They turn up in ordinary companies too.

<!-- markdownlint-disable MD034 -->

{{< cta eyebrow="From the store" title="Leadership OS" button="See Leadership OS" url="https://store.cybersecurityos.net/l/cybersecurity-leadership-os" secondary="About membership" secondaryURL="/membership/" >}}
The mental models I use for running a security team, setting priorities and explaining risk.
{{< /cta >}}

## A three-step way to use this

1. **Assess.** List the assets that would hurt most to lose and how someone would reach each one. This week's stories suggest three routes: a phished code, an unpatched public server and a default credential.
2. **Adopt.** Pick controls that hold when one thing fails. Phishing-resistant sign-in still works after a password leaks. Monitoring for new remote access tools still works after a server is breached.
3. **Integrate.** Agree the order of work with the people who own the systems. Give junior analysts a real case to work through, such as writing the detection for an unapproved VPN client.

## Also worth reading

- A judge said the FTC's investigation into Media Matters "should alarm all Americans" ([TechCrunch](https://techcrunch.com/2025/08/16/judge-says-ftc-investigation-into-media-matters-should-alarm-all-americans/)).
- OpenAI is preparing a Chromium-based AI browser ([BleepingComputer](https://www.bleepingcomputer.com/news/artificial-intelligence/openai-prepares-chromium-based-ai-browser-to-take-on-google/)). If your staff will want it, decide your policy before it ships.

If you're trying to get into the field, [Cyber Launchpad OS](https://cybersecurityos.gumroad.com/l/cyber-launchpad-os) is the plan I put together for that.

**Tools I use:** [Hypefury](https://hypefury.com/?via=trilltayo) for scheduling posts and [Carrd](https://try.carrd.co/trilltayo) for landing pages. These are affiliate links, so I may earn a commission if you sign up.
