const axios = require('axios');

// Sends an event to an n8n Webhook node. Never throws: a failed automation
// must not break the main request.
async function notifyN8n(event, data) {
  const url = process.env.N8N_WEBHOOK_URL;
  if (!url) return; // automation not configured, skip silently
  try {
    await axios.post(url, { event, ...data }, { timeout: 5000 });
  } catch (err) {
    console.error('n8n webhook failed:', err.message);
  }
}

module.exports = notifyN8n;
