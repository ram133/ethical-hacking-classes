/**
 * Ethical Hacking Classes — Example Cloudflare Worker
 *
 * Deploy this on your Cloudflare account if desired.
 * Possible uses:
 *   - Serve lessons.json as a lightweight API
 *   - Receive Telegram webhooks and reply
 *   - Redirect short links to the GitHub Pages site
 *
 * Replace TELEGRAM_BOT_TOKEN and other secrets with Cloudflare secrets / env vars.
 */

const SITE = "https://ram133.github.io/ethical-hacking-classes";
const RAW_LESSONS = "https://raw.githubusercontent.com/ram133/ethical-hacking-classes/main/bot/lessons.json";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Simple health check
    if (url.pathname === "/" || url.pathname === "/health") {
      return json({ ok: true, project: "ethical-hacking-classes", site: SITE });
    }

    // Serve lessons for the Telegram bot or other clients
    if (url.pathname === "/api/lessons") {
      try {
        const res = await fetch(RAW_LESSONS);
        const data = await res.json();
        return json(data);
      } catch (e) {
        return json({ error: "Failed to load lessons" }, 502);
      }
    }

    // Redirect root traffic to the main site
    if (url.pathname === "/go" || url.pathname === "/site") {
      return Response.redirect(SITE, 302);
    }

    // Telegram webhook placeholder
    // Set your bot webhook to https://your-worker.workers.dev/telegram
    if (url.pathname === "/telegram" && request.method === "POST") {
      // TODO: verify Telegram secret token if you set one
      // const update = await request.json();
      // Handle /start, /ethics, /roadmap, etc.
      // Use env.TELEGRAM_BOT_TOKEN to call the Bot API
      return json({ ok: true, message: "Webhook received (implement handlers)" });
    }

    return json({ error: "Not found", try: ["/health", "/api/lessons", "/go"] }, 404);
  },
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=300",
    },
  });
}
