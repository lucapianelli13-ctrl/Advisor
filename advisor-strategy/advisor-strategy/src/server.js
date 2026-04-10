require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
const PORT = process.env.PORT || 3000;

// Codici accesso validi — aggiungili qui o in .env come ACCESS_CODES=codice1,codice2,codice3
const ACCESS_CODES = new Set(
  (process.env.ACCESS_CODES || 'demo123')
    .split(',')
    .map(c => c.trim().toLowerCase())
);

// Verifica codice accesso
app.post('/api/auth', (req, res) => {
  const { code } = req.body;
  if (!code) return res.status(400).json({ error: 'Codice mancante' });
  if (ACCESS_CODES.has(code.trim().toLowerCase())) {
    res.json({ ok: true });
  } else {
    res.status(401).json({ error: 'Codice non valido' });
  }
});

// Proxy verso Anthropic — la API key non esce mai dal server
app.post('/api/chat', async (req, res) => {
  const { code, model, messages, system } = req.body;

  if (!code || !ACCESS_CODES.has(code.trim().toLowerCase())) {
    return res.status(401).json({ error: 'Non autorizzato' });
  }

  const MODELS = {
    haiku: 'claude-haiku-4-5-20251001',
    sonnet: 'claude-sonnet-4-6'
  };

  if (!MODELS[model]) return res.status(400).json({ error: 'Modello non valido' });
  if (!messages || !Array.isArray(messages)) return res.status(400).json({ error: 'Messaggi mancanti' });

  try {
    const body = { model: MODELS[model], max_tokens: 1000, messages };
    if (system) body.system = system;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify(body)
    });

    const data = await response.json();
    if (data.error) return res.status(500).json({ error: data.error.message });
    res.json({ text: data.content[0].text });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`Advisor Strategy in ascolto su http://localhost:${PORT}`));
