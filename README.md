# Ethical Hacking Classes

**A modern, structured learning resource for ethical hacking and penetration testing — 2026 edition.**

Free educational hub for **authorized**, legal ethical hacking. Full learning roadmap, curated resources, tool overviews, lab recommendations, certification guidance, and a clean website.

> **Important**: All techniques and tools are for educational purposes and use **only** on systems you own or have explicit written permission to test. Unauthorized access is illegal.

## 🌐 Live Website

**https://ram133.github.io/ethical-hacking-classes/**

> If the root still shows the README, set GitHub Pages to **branch `main` + folder `/docs`** in repo Settings → Pages.

## 💬er Telegram Bot

**[@ethical_hacking_classes_bot](https://t.me/ethical_hacking_classes_bot)**

Commands: `/start` `/ethics` `/roadmap` `/tools` `/labs` `/certs` `/daily` `/resources` `/help`

The bot is configured (name, description, command menu). To make it reply, deploy the Cloudflare Worker in `cloudflare/telegram-worker.js` and set the webhook (see that file). Store the bot token only as a Cloudflare secret named `TELEGRAM_BOT_TOKEN` — never commit the token.

## 📚 What's Inside

| Section | Description |
|---------|-------------|
| **Curriculum / Roadmap** | Phase-by-phase path from beginner to professional |
| **Foundations** | Networking, Linux, scripting, security principles |
| **Core Skills** | Recon, scanning, web security, vulnerability analysis |
| **Tools** | Essential tools with purpose and recommended learning order |
| **Practice Platforms** | TryHackMe, Hack The Box, PortSwigger Academy, and more |
| **Certifications** | Recommended path (Security+, eJPT, CEH, OSCP, etc.) |
| **Emerging Topics** | AI/LLM security, cloud security, API security |
| **Ethics & Legal** | Rules of engagement, responsible disclosure |

## 🗺️ Quick Learning Path Overview

1. **Foundations** — Networking, Linux, basic scripting
2. **Security Fundamentals** — CIA triad, common threats, threat modeling
3. **Reconnaissance & Scanning**
4. **Web Application Security** — OWASP Top 10
5. **Vulnerability Assessment & Controlled Exploitation** (lab environments only)
6. **Reporting & Professional Skills**
7. **Specialization** — Cloud, Active Directory, AI security, red teaming

## ⚖️ Ethics First

- Always obtain **written authorization** before testing any system.
- Practice exclusively in legal labs, CTFs, and personal environments you control.
- Follow responsible disclosure practices.
- Understand local and international computer crime laws.

## 🚀 Getting Started

1. Read the [Ethics](https://ram133.github.io/ethical-hacking-classes/ethics.html) page.
2. Set up a safe home lab (VirtualBox/VMware + Kali Linux + vulnerable practice VMs).
3. Follow the [Curriculum](https://ram133.github.io/ethical-hacking-classes/curriculum.html).
4. Practice on platforms listed in [Resources](https://ram133.github.io/ethical-hacking-classes/resources.html).
5. Document everything — build a portfolio of lab reports.

## ☁️ Cloudflare Worker

- `cloudflare/worker.js` — lightweight API / redirects
- `cloudflare/telegram-worker.js` — **full Telegram bot** (commands + ethics guardrails)

Deploy the telegram worker, set secret `TELEGRAM_BOT_TOKEN`, then set the webhook to `https://YOUR_WORKER.workers.dev/telegram`.

## 📁 Repository Structure

```
ethical-hacking-classes/
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── docs/                  # GitHub Pages site
├── bot/                   # lessons.json + command docs
└── cloudflare/            # Workers (API + Telegram bot)
```

## 🤝 Contributing

Suggestions for updated resources, new free labs, or clarifications are welcome via issues or pull requests. Keep all contributions focused on ethical, legal, educational content.

## 📜 License

MIT License. Use freely for learning and teaching.

---

**Built for learners who want to defend systems by understanding how they can be attacked — the right way.**
