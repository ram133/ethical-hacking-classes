/**
 * Ethical Hacking Classes — Telegram Bot Worker
 *
 * Deploy on Cloudflare Workers.
 * Set secret: TELEGRAM_BOT_TOKEN (never hardcode the token)
 *
 * Optional: set webhook after deploy:
 *   curl "https://api.telegram.org/bot<TOKEN>/setWebhook?url=https://YOUR_WORKER.workers.dev/telegram"
 */

const SITE = "https://ram133.github.io/ethical-hacking-classes";
const RAW_LESSONS = "https://raw.githubusercontent.com/ram133/ethical-hacking-classes/main/bot/lessons.json";

const ETHICS_TEXT = `⚖️ *Ethics First*

• Only test systems you *own* or have *written permission* to test
• Use legal labs & CTF platforms while learning
• Unauthorized access is illegal

Full ethics guide: ${SITE}/ethics.html`;

const ROADMAP_TEXT = `🗺️ *Learning Roadmap*

1. Foundations — Networking, Linux, scripting
2. Security Fundamentals — CIA triad, threats
3. Recon & Scanning — OSINT, Nmap
4. Web Security — OWASP Top 10, Burp
5. Labs & Exploitation — controlled practice only
6. Reporting & Professional skills
7. Specialize — Cloud, AD, AI/LLM security

Full curriculum: ${SITE}/curriculum.html`;

const TOOLS_TEXT = `🛠️ *Essential Tools (learn in order)*

1. Linux command line + Bash
2. Wireshark
3. Nmap
4. Burp Suite Community (or ZAP)
5. Netcat

Then: Hashcat, Metasploit (labs only), ffuf, etc.

Details: ${SITE}/tools.html`;

const LABS_TEXT = `🧪 *Practice Platforms*

• TryHackMe — guided paths (great for beginners)
• Hack The Box — realistic machines + Academy
• PortSwigger Web Security Academy — free web labs
• OverTheWire — classic wargames
• VulnHub — downloadable vulnerable VMs

Build a home lab (Kali + Metasploitable/Juice Shop). Never expose vulnerable VMs to the internet.

More: ${SITE}/resources.html`;

const CERTS_TEXT = `📜 *Certification Path*

*Entry*
• CompTIA Security+
• ISC2 CC (free)
• eJPT

*Intermediate*
• PenTest+ / CEH / PNPT

*Advanced practical*
• OSCP, CPTS (HTB), OSWE

Choose based on career goals. Practical hands-on certs are highly valued.`;

const HELP_TEXT = `Commands:
/start — Welcome
/ethics — Legal rules
/roadmap — Learning path
/tools — Essential tools
/labs — Practice platforms
/certs — Certifications
/daily — Today's tip
/resources — Website links
/help — This message

Site: ${SITE}`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/" || url.pathname === "/health") {
      return json({ ok: true, bot: "ethical_hacking_classes_bot", site: SITE });
    }

    if (url.pathname === "/api/lessons") {
      try {
        const res = await fetch(RAW_LESSONS);
        return json(await res.json());
      } catch {
        return json({ error: "Failed to load lessons" }, 502);
      }
    }

    if (url.pathname === "/telegram" && request.method === "POST") {
      if (!env.TELEGRAM_BOT_TOKEN) {
        return json({ error: "TELEGRAM_BOT_TOKEN secret not set" }, 500);
      }
      try {
        const update = await request.json();
        await handleUpdate(update, env.TELEGRAM_BOT_TOKEN);
        return json({ ok: true });
      } catch (e) {
        console.error(e);
        return json({ ok: true }); // always 200 to Telegram
      }
    }

    return json({ error: "Not found" }, 404);
  },
};

async function handleUpdate(update, token) {
  const msg = update.message || update.edited_message;
  if (!msg || !msg.text) return;

  const chatId = msg.chat.id;
  const text = msg.text.trim();
  const cmd = text.split(/[\s@]/)[0].toLowerCase();

  let reply;

  switch (cmd) {
    case "/start":
      reply = `Welcome to *Ethical Hacking Classes* 🛡️\n\nThis bot teaches *authorized*, legal ethical hacking only.\n\n${ETHICS_TEXT}\n\nUse /roadmap to begin or /help for all commands.\n\nFull site: ${SITE}`;
      break;
    case "/ethics":
      reply = ETHICS_TEXT;
      break;
    case "/roadmap":
      reply = ROADMAP_TEXT;
      break;
    case "/tools":
      reply = TOOLS_TEXT;
      break;
    case "/labs":
      reply = LABS_TEXT;
      break;
    case "/certs":
      reply = CERTS_TEXT;
      break;
    case "/resources":
      reply = `📚 *Website*\n\n• Home: ${SITE}/\n• Curriculum: ${SITE}/curriculum.html\n• Tools: ${SITE}/tools.html\n• Resources: ${SITE}/resources.html\n• Ethics: ${SITE}/ethics.html\n• FAQ: ${SITE}/faq.html`;
      break;
    case "/daily":
      reply = await getDailyTip();
      break;
    case "/help":
      reply = HELP_TEXT;
      break;
    default:
      // Soft guardrail for risky requests
      if (/hack (a |the |my |his |her |their )?(site|website|server|wifi|account|phone|computer|neighbor)/i.test(text) ||
          /how (do|to) (i |you )?(hack|break into|attack)/i.test(text)) {
        reply = `I only help with *legal, authorized* learning.\n\nPractice on:\n• TryHackMe\n• Hack The Box\n• PortSwigger Academy\n• Your own lab VMs\n\nUnauthorized access is illegal. See /ethics`;
      } else {
        reply = `Try /help for commands, or visit the full site:\n${SITE}`;
      }
  }

  await sendMessage(token, chatId, reply);
}

async function getDailyTip() {
  try {
    const res = await fetch(RAW_LESSONS);
    const data = await res.json();
    const tips = data.daily_tips || [];
    const lessons = data.lessons || [];
    const day = Math.floor(Date.now() / 86400000);
    if (tips.length) {
      const tip = tips[day % tips.length];
      return `💡 *Today's tip*\n\n${tip}\n\n_${data.ethics_reminder || "Practice only on authorized systems."}_`;
    }
    if (lessons.length) {
      const l = lessons[day % lessons.length];
      return `📖 *${l.title}*\n\n${l.short}\n\n${l.body}`;
    }
  } catch {}
  return `💡 Master networking and Linux first — they unlock almost everything else.\n\n${SITE}/curriculum.html`;
}

async function sendMessage(token, chatId, text) {
  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "Markdown",
      disable_web_page_preview: true,
    }),
  });
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
