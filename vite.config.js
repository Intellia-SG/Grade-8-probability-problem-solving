import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VOICE_SETTINGS, VOICE_ID, MODEL_ID } from './src/utils/voiceConfig.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiKey = (
    env.ELEVENLABS_API_KEY ||
    env.VITE_ELEVENLABS_API_KEY ||
    process.env.ELEVENLABS_API_KEY ||
    process.env.VITE_ELEVENLABS_API_KEY ||
    ''
  ).trim();

  return {
    base: process.env.VITE_BASE_PATH || '/',
    plugins: [
      react(),
      {
        name: 'elevenlabs-dev-middleware',
        configureServer(server) {
          server.middlewares.use('/api/elevenlabs', async (req, res) => {
            if (req.method !== 'POST') {
              res.statusCode = 405;
              res.end();
              return;
            }
            let body = '';
            req.on('data', (chunk) => {
              body += chunk;
            });
            req.on('end', async () => {
              try {
                const { text, style = 'statement' } = JSON.parse(body || '{}');
                if (!text || typeof text !== 'string' || text.length > 600) {
                  res.statusCode = 400;
                  res.end(JSON.stringify({ error: 'Invalid text' }));
                  return;
                }
                if (!apiKey) {
                  res.statusCode = 503;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ error: 'ELEVENLABS_API_KEY not configured' }));
                  return;
                }
                const r = await fetch(
                  `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
                  {
                    method: 'POST',
                    headers: {
                      'xi-api-key': apiKey,
                      'Content-Type': 'application/json',
                      Accept: 'audio/mpeg',
                    },
                    body: JSON.stringify({
                      text,
                      model_id: MODEL_ID,
                      voice_settings: VOICE_SETTINGS[style] || VOICE_SETTINGS.statement,
                    }),
                  }
                );
                if (!r.ok) {
                  res.statusCode = r.status;
                  res.end();
                  return;
                }
                const buf = Buffer.from(await r.arrayBuffer());
                res.setHeader('Content-Type', 'audio/mpeg');
                res.end(buf);
              } catch (err) {
                res.statusCode = 500;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: err.message }));
              }
            });
          });
        },
      },
    ],
    server: {
      port: 3000,
      open: true,
    },
  };
});

