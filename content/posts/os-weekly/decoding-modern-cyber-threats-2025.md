---
title: "When Trusted Tools Turn on You: Velociraptor, VS Code and a Fake PDF Editor"
date: 2025-09-01
draft: false
tags:
  [
    "CybersecurityOS",
    "Cybersecurity",
    "Cyber Threats",
    "Risk Management",
    "Frameworks",
    "Career Development",
  ]
categories: ["Threat Intelligence", "Career Development"]
description: "Attackers used a forensic tool and VS Code for remote access, a fake PDF editor stole credentials, and scam gambling sites spread. A three-step way to respond."
slug: "decoding-modern-cyber-threats-2025"
images:
  - /posts/os-weekly/images/vscode-tunnelling-2025.png
featured_image: /posts/os-weekly/images/vscode-tunnelling-2025.png
author: "Michael Tayo"
keywords: "Velociraptor forensic tool abuse, TamperedChef infostealer fake PDF editor, VS Code tunneling covert C2, personal cybersecurity concierge, scam gambling cryptocurrency, cloud audits trust multiplier, cyber threat 3-step model 2025"
faq:
  - q: "How are attackers abusing the Velociraptor forensic tool?"
    a: "In an August 2025 intrusion investigated by Sophos, attackers installed Velociraptor, an open-source incident response tool, and used it to download Visual Studio Code. They ran VS Code with its tunnel option on, which gives remote access and code execution. Sophos advises treating unauthorized Velociraptor use as a possible lead-up to ransomware."
  - q: "What is the TamperedChef infostealer and how is it delivered?"
    a: "TamperedChef is malware hidden in a fake PDF editor called AppSuite PDF Editor, promoted through ads. The app looked normal after installation, and its data-stealing features were switched on weeks later."
  - q: "What is a personal cybersecurity concierge service?"
    a: "A service that looks after one person or family: watching for exposed credentials, advising on privacy settings and helping when something goes wrong. The Wall Street Journal reported growing interest in them."
  - q: "What is the three-step model in this post?"
    a: "Notice when a trusted tool is used in a way you did not expect. Build the logs, audits and contacts you will need before an incident. Practice the response so people can act on it quickly."
  - q: "Why should cloud audits be continuous?"
    a: "A yearly audit tells you what was wrong on one day. Checking all year finds a misconfiguration or an unexpected tool while there is still time to fix it, and gives you evidence to show customers."
---

Attackers don't always bring their own tools. This week they used a forensic agent, a code editor and a PDF app, all of which look normal on a work laptop.

## Step 1: Notice when a trusted tool is out of place

**Velociraptor and VS Code.** Sophos investigated an intrusion where the attackers installed Velociraptor, an open-source incident response tool, and used it to download Visual Studio Code. They ran VS Code with its tunnel option on, which allows remote access ([The Hacker News](https://thehackernews.com/2025/08/attackers-abuse-velociraptor-forensic.html)). Sophos says to treat unauthorized Velociraptor use as a possible lead-up to ransomware.

![Cybersecurity threat from TamperedChef infostealer via fake PDF Editor](/posts/os-weekly/images/tamper-pdf.png)

**A fake PDF editor.** TamperedChef is an infostealer hidden inside an app called AppSuite PDF Editor and promoted through ads. It behaved normally at first, and the stealing features were switched on weeks later ([BleepingComputer](https://www.bleepingcomputer.com/news/security/tamperedchef-infostealer-delivered-through-fraudulent-pdf-editor/)). A quick test after installation would have missed it.

**Scam gambling sites.** Polished gaming sites offer free credits to draw in people who hold cryptocurrency, then keep their deposits ([Krebs on Security](https://krebsonsecurity.com/2025/08/affiliates-flock-to-soulless-scam-gambling-machine/)).

**What to do:** Keep a list of approved remote access and admin tools, and alert on the rest. Alert on VS Code tunnels unless your developers use them. Give staff an approved PDF editor so they don't search for one.

## Step 2: Build what you'll need before an incident

![The necessity of a personal cybersecurity concierge](/posts/os-weekly/images/person-cyber-2025.png)

- **Audit all year.** Dark Reading argues that audits can speed up cloud work instead of slowing it down ([Dark Reading](https://www.darkreading.com/cybersecurity-operations/audit-speed-bump-cloud-co-pilot)). Regular checks also catch a misconfiguration before an attacker does.
- **Know who you'd call.** Talos makes the case for mentorship and for "hacking stuff together" with peers ([Talos](https://blog.talosintelligence.com/link-up-lift-up-level-up/)). The person you compare notes with today is the one who answers during an incident.
- **Cover people as well as systems.** Some executives now hire a personal cybersecurity concierge ([Wall Street Journal](https://www.wsj.com/tech/cybersecurity/personal-cybersecurity-concierge-b6c1561c)). A cheaper start is a password manager, security keys and a credit freeze for the people attackers are most likely to target.

<!-- markdownlint-disable MD034 -->

{{< cta eyebrow="From the store" title="Leadership OS" button="See Leadership OS" url="https://store.cybersecurityos.net/l/cybersecurity-leadership-os" secondary="About membership" secondaryURL="/membership/" >}}
The mental models I use for running a security team, setting priorities and explaining risk.
{{< /cta >}}

## Step 3: Practice the response

Take one of the cases above and walk through it with your team. Suppose Velociraptor shows up on a server and nobody installed it. Who isolates the machine? Who checks for VS Code tunnels elsewhere? Who decides whether to tell customers? Write down where people got stuck, fix that, and run it again next quarter.

## Also worth reading

- Two unnamed customers made up 39% of Nvidia's Q2 revenue ([TechCrunch](https://techcrunch.com/2025/08/30/nvidia-says-two-mystery-customers-accounted-for-39-of-q2-revenue/)). Ask the same question about your suppliers: which one could you not lose?

If you're trying to get into the field, [Cyber Launchpad OS](https://cybersecurityos.gumroad.com/l/cyber-launchpad-os) is the plan I put together for that.

**Tools I use:** [Hypefury](https://hypefury.com/?via=trilltayo) for scheduling posts and [Carrd](https://try.carrd.co/trilltayo) for landing pages. These are affiliate links, so I may earn a commission if you sign up.
