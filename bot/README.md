# Telegram Bot for Ethical Hacking Classes

This folder prepares content and structure for a Telegram robot that teaches from the curriculum on this site.

## Goals of the Bot

- Deliver short daily lessons or tips aligned with the learning phases
- Answer basic questions about the roadmap, tools, and ethics
- Send lab reminders and practice platform links
- Offer simple quizzes to reinforce concepts
- Always emphasize **authorized testing only**

## Suggested Commands

See `commands.md` for a recommended command list.

## Content Feed

`lessons.json` contains sample structured lessons the bot can pull from. Expand it as you add more material.

## Architecture Ideas

1. **Simple**: Telegram Bot API + polling or webhook on a Cloudflare Worker (see `../cloudflare/`).
2. **With AI**: Bot receives message → Worker or Hermes endpoint → Grok/Claude/etc. answers using the curriculum as context + ethics guardrails.
3. **Scheduled**: Daily tip at a fixed time (e.g. 06:00 ChST) using a cron trigger on Cloudflare or your existing automation.

## Ethics Guardrails (Critical)

The bot **must**:

- Refuse any request that involves unauthorized access, real-world targets without permission, or illegal activity.
- Redirect users to legal labs and the Ethics page.
- Never provide step-by-step exploit instructions for production systems.

## Next Steps for You

1. Create a bot with [@BotFather](https://t.me/BotFather) and get the token.
2. Decide hosting (Cloudflare Worker recommended if you already use Cloudflare).
3. Wire the token and webhook/polling.
4. Load `lessons.json` and the site content as knowledge.
5. Add the bot username to the main README and website when ready.

When the bot is live, open an issue or PR so the site can link to it.
