import { VOICE_ID, MODEL_ID, VOICE_SETTINGS } from '../src/utils/voiceConfig.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { text, style = 'statement' } = req.body || {};
  if (typeof text !== 'string' || !text.trim() || text.length > 600 || !VOICE_SETTINGS[style]) {
    return res.status(400).json({ error: 'Bad request' });
  }
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'ELEVENLABS_API_KEY not configured' });
  }
  try {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify({
        text,
        model_id: MODEL_ID,
        voice_settings: VOICE_SETTINGS[style],
      }),
    });
    if (!r.ok) return res.status(502).end();
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(Buffer.from(await r.arrayBuffer()));
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

