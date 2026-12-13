---
title: "Zero Trust on a $0 Budget, Part 2: Reaching My Home Network with Cloudflare Tunnel"
seo_title: "Cloudflare Tunnel Homelab Setup: Zero Trust Free Plan (Part 2)"
date: 2026-12-13
draft: true
author: "Michael Tayo"
tags:
  [
    "Cloudflare",
    "Cloudflare One",
    "Cloudflare Tunnel",
    "Zero Trust",
    "ZTNA",
    "Cloudflare Access",
    "Cloudflare Gateway",
    "Split Tunneling",
    "Network Segmentation",
    "Homelab",
  ]
categories: ["Security Engineering", "Cloud Security"]
description: "Use Cloudflare Tunnel on the free Zero Trust plan to reach a home network without open ports, protect the first app with Access, and block everything else."
slug: "cloudflare-one-free-plan-zero-trust-part-2"
show_reading_time: true
keywords: "Cloudflare Tunnel homelab, Cloudflare Zero Trust free, cloudflared setup, Cloudflare Tunnel private network, Cloudflare Access self-hosted application, Cloudflare split tunnel exclude private network, Gateway network policy block, Cloudflare One free plan, zero trust network segmentation, replace VPN homelab"
faq:
  - q: "Does Cloudflare Tunnel require opening ports on my router?"
    a: "No. The cloudflared connector makes outbound-only connections to Cloudflare, so you don't need port forwards or a public IP. Traffic to your apps and private network comes in through those outbound connections."
  - q: "What's the difference between a published application and a private network route?"
    a: "A published application maps a public hostname, like app.example.com, to a service behind the tunnel, and anyone on the internet can reach it unless you put an Access application in front of it. A private network route (a CIDR route) makes a private IP range reachable only from devices running the Cloudflare One Client in your organization."
  - q: "Why can't my enrolled device reach my home subnet after I add a CIDR route?"
    a: "In the default Exclude mode, private RFC 1918 ranges are excluded from the tunnel, so traffic to your home subnet never reaches Cloudflare. Delete the RFC 1918 range that contains your subnet from the Split Tunnels exclude list, then re-add the parts of that range you still want excluded. Cloudflare's docs include a calculator for this."
  - q: "Do I need to turn on the Gateway proxy to reach private IPs?"
    a: "Yes. In Traffic policies > Traffic settings, turn on Allow Secure Web Gateway to proxy traffic and select TCP. Select UDP too if you need to reach internal DNS resolvers or other UDP services. Gateway network policies also rely on the proxy."
  - q: "How do I make sure enrolled devices can only reach what I allow?"
    a: "Create Gateway network policies under Traffic policies > Firewall policies > Network. Put specific Allow policies for each destination at the top, then a catch-all Block policy for your whole private range below them. Policies are evaluated top to bottom and the first match applies, so anything not explicitly allowed is blocked."
---

<!--
DRAFT NOTES FOR MICHAEL (remove before publishing)

- Everything in this draft that describes Cloudflare's product (menu paths, settings,
  behavior) comes from Cloudflare's docs as of December 2026. Click through each path
  once while you do the setup; the dashboard moves things around.
- Every "[MICHAEL: ...]" block is where your own tested result goes: what you actually
  ran, what broke, what you saw. That first-hand part is what makes Part 1 rank, so
  don't publish with placeholders.
- Swap the example values (192.168.1.0/24, 192.168.1.20, nas.example.com) for yours,
  or keep them as examples if you'd rather not publish your layout.
- Before publishing: set draft: false, update the date, add a thumbnail/social image
  like Part 1, add this post to the Zero Trust guide (content/guides/zero-trust.md),
  and update the "What's next" list at the end of Part 1 to link here.
-->

In [Part 1]({{< relref "/posts/security/cloudflare-one-free-plan-zero-trust-part-1.md" >}}), I set up Cloudflare One's free plan: a Zero Trust organization, enrollment rules, device profiles, and split tunnels. My Mac was enrolled and protected, but there was nothing behind it yet. No apps, no route into my home network.

This part fixes that. By the end, my enrolled Mac can reach my home network from anywhere, without a single open port on my router, and it can reach **only** what I've explicitly allowed.

> **[MICHAEL: one or two sentences on your setup: what's on your home network (NAS, Pi, Home Assistant, a lab server), and what you wanted to reach remotely. Readers relate to the specific problem.]**

## What we're building

Part 2 covers four pieces:

1. **Cloudflare Tunnel:** an outbound-only connector on a machine at home.
2. **A private network route** so enrolled devices can reach the home subnet.
3. **Split tunnel and Gateway changes** so that traffic actually goes through Cloudflare.
4. **Access and Gateway policies:** one app protected by the device-bound Access policy from Part 1, and a catch-all block so nothing else on the network is reachable by default.

| Piece                  | What it does                                                                 |
| ---------------------- | ---------------------------------------------------------------------------- |
| `cloudflared`          | Runs at home and makes outbound connections to Cloudflare. No inbound ports. |
| Private network route  | Tells Cloudflare which private IP range sits behind the tunnel               |
| Published application  | Maps a public hostname to one service behind the tunnel                      |
| Access application     | Checks identity and device before any request reaches the app                |
| Gateway network policy | Decides which private IPs and ports an enrolled device is allowed to reach   |

## Step 1: Create the tunnel

You can manage tunnels from either dashboard. In Cloudflare One, go to **Networks** > **Connectors** > **Cloudflare Tunnels**. In the main Cloudflare dashboard, it's **Networking** > **Tunnels**.

1. Select **Create a tunnel**.
2. Choose **Cloudflared** as the connector type and select **Next**.
3. Name the tunnel after what it connects, for example `home-lab`.
4. Pick your operating system. The dashboard shows an install command that includes your tunnel token. Run it on the machine that will host the connector.

The machine you pick needs to be on whenever you want remote access. An always-on box like a NAS, a Raspberry Pi, or a small server works better than a laptop.

> **[MICHAEL: which machine you used, which install option (service vs. Docker), and the exact command shape you ran, with the token removed. Note anything that tripped you up.]**

Once `cloudflared` connects, the tunnel shows as **Healthy** in the dashboard.

Treat the tunnel token like a password. Anyone who has it can run a connector for your tunnel.

## Step 2: Route the home subnet through the tunnel

A tunnel can do two different jobs, and it's worth being clear about which one you want:

- **Published application:** a public hostname like `nas.example.com` points to one service behind the tunnel. Anyone on the internet can reach the hostname unless you put Access in front of it.
- **Private network route:** a CIDR range like `192.168.1.0/24` becomes reachable, but only from devices running the Cloudflare One Client in your organization. Nothing is published to the internet.

For reaching the home network, I want the second. Add a **CIDR** route to the tunnel with your home subnet, for example `192.168.1.0/24`.

Keep the range as small as it can be. Routing `192.168.0.0/16` when your network is `192.168.1.0/24` makes far more address space reachable than you need, and it's more likely to collide with the network at a hotel or coffee shop.

## Step 3: Carve your subnet out of the split tunnel exclude list

This is the step that makes it actually work, and it connects straight back to Part 1.

In the default **Exclude** mode, private RFC 1918 ranges are excluded from the tunnel. That's why your printer still worked with the client on. It also means traffic to `192.168.1.0/24` never reaches Cloudflare, so the route from Step 2 does nothing yet.

In your device profile's **Split Tunnels** settings:

1. Delete the RFC 1918 range that contains your subnet. For `192.168.1.0/24`, that's `192.168.0.0/16`.
2. Re-add the rest of that range so other `192.168.x.x` networks stay local. Cloudflare's split tunnel docs include a calculator: put the deleted range in **Base CIDR** and your subnet in **Subtracted CIDRs**, then add each result back to the exclude list.

As Part 1 noted, changing split tunnels restarts the client connection, and profile changes can take a few minutes to reach the device.

> **[MICHAEL: what happened when you were at home with the client on after this change. Did local traffic to your subnet start going through Cloudflare, and did that matter for you? This is a real-world detail readers will want.]**

## Step 4: Turn on the Gateway proxy

To reach private IPs through the client, Gateway has to proxy the traffic. In Cloudflare One, go to **Traffic policies** > **Traffic settings**. Under **Proxy and inspection**:

1. Turn on **Allow Secure Web Gateway to proxy traffic**.
2. Select **TCP**.
3. Select **UDP** if you need to reach internal DNS resolvers or other UDP services.

Network policies in Step 6 depend on this too.

At this point, my enrolled Mac could reach the home subnet from outside the house.

> **[MICHAEL: the first test you ran (ping, SSH, opening the NAS UI by IP) from off your home network, and the result.]**

## Step 5: Put the first app behind Access

Some services are easier to reach by name than by IP, and some you'll want to open from a browser. For one service, I added a published application and protected it with the Access policy I planned in Part 1.

**Add the route.** On the tunnel, add a **Published application** route. Enter a subdomain, pick your domain, and set the service URL to the local address, for example `http://192.168.1.20:5000`. You need a domain on Cloudflare for this, as Part 1 mentioned.

**Add the Access application before anyone finds the hostname.** In Cloudflare One, go to **Access controls** > **Applications**, select **Create new application**, choose **Self-hosted and private**, and add the same public hostname. Then attach a policy:

| Action | Rule type | Selector | Value             |
| ------ | --------- | -------- | ----------------- |
| Allow  | Include   | Emails   | `you@example.com` |
|        | Require   | Gateway  | Gateway           |

Access applications are deny by default, so only requests matching this policy get through. The **Require Gateway** rule means the request must come from a device running the Cloudflare One Client and enrolled in your organization. As in Part 1, use the **Gateway** selector, not **WARP**, because WARP also accepts the free consumer app.

Order matters: publishing the route makes the hostname reachable from the internet. Create the Access application at the same time, not "later."

> **[MICHAEL: which app you put behind Access, and what it looked like to log in from your enrolled Mac vs. from a device that isn't enrolled (it should be blocked).]**

## Step 6: Block everything you didn't allow

Routing the whole subnet means an enrolled device can reach every IP and port on it. That's the old VPN problem: once you're in, you're in. For Zero Trust, flip it so nothing is reachable unless a policy allows it.

In Cloudflare One, go to **Traffic policies** > **Firewall policies**, open the **Network** tab, and add network policies. Policies are evaluated top to bottom and the first match applies, so specific Allow policies go above the catch-all Block.

**Allow what you use** (one policy per service):

| Selector         | Operator | Value             | Logic | Action |
| ---------------- | -------- | ----------------- | ----- | ------ |
| Destination IP   | in       | `192.168.1.20`    | And   | Allow  |
| Destination Port | in       | `5000`            | And   |        |
| User Email       | in       | `you@example.com` |       |        |

**Then block the rest of the subnet:**

| Selector       | Operator | Value            | Action |
| -------------- | -------- | ---------------- | ------ |
| Destination IP | in       | `192.168.1.0/24` | Block  |

Now an enrolled device can reach port 5000 on one machine, and nothing else on the home network. If that device is ever compromised, the attacker inherits the same narrow access instead of the whole subnet.

> **[MICHAEL: your actual allow list, and a quick test showing something not on it gets blocked (for example SSH to another host). If you saw the block in Gateway's network logs, mention it. Remember the free plan keeps those logs for 24 hours.]**

## What changed from Part 1

| Before                                    | After                                                         |
| ----------------------------------------- | ------------------------------------------------------------- |
| Enrolled Mac, nothing to connect to       | Home subnet reachable from anywhere, no open router ports     |
| Access policy planned                     | First app live behind identity + enrolled-device checks       |
| Home subnet excluded from the tunnel      | Home subnet routed through Cloudflare and filtered by Gateway |
| "Connected" would have meant "everything" | Only explicitly allowed IPs and ports are reachable           |

## Free plan notes for this part

- **Tunnels and Gateway network filtering are included** on the free plan, along with Access.
- **Gateway logs are kept for 24 hours**, so check them soon after you test.
- **You need a domain on Cloudflare** for published applications. Private network routes don't need one.

> **[MICHAEL: confirm nothing in this part hit a free-plan limit for you. If something did, say so here.]**

## What's next in this series

- **Part 3: App policies for routing traffic.** Gateway DNS, network, and HTTP policies, and the TLS decryption decision that comes with them.
- **Part 4: Authentication and endpoint policies.** Identity providers, session lengths, and device posture checks beyond "is the client running."

If you're reading this to learn Zero Trust for work, the pattern here is the core of it: no inbound exposure, identity and device checks on every request, and default-deny between users and the network.

> **Want Part 3 when it lands?** Subscribe to CybersecurityOS with the signup form below. You'll get the rest of this series plus weekly insights, tools, and frameworks for security pros.
