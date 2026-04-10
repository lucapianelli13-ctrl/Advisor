# Advisor Strategy

Chat con routing automatico Haiku / Sonnet. Accesso tramite codici univoci.

## Setup locale

```bash
npm install
cp .env.example .env
# Modifica .env con la tua API key e i codici accesso
npm start
```

Apri http://localhost:3000

## Deploy su Railway (5 minuti)

1. Crea account su https://railway.app
2. "New Project" → "Deploy from GitHub repo"
3. Collega questa repo
4. Vai in "Variables" e aggiungi:
   - `ANTHROPIC_API_KEY` = la tua key
   - `ACCESS_CODES` = CODICE1,CODICE2,CODICE3
5. Railway fa il deploy automatico

L'URL pubblico lo trovi in "Settings" → "Domains".

## Gestire i codici accesso

Ogni codice in ACCESS_CODES è un utente. Aggiungine/rimuovine quando vuoi e rideploya (2 secondi su Railway).

Formato consigliato: NOME-ANNO (es. MARIO-2024, AZIENDA-001)

## Costi indicativi Anthropic

- Haiku: ~$0.001 per conversazione media
- Sonnet: ~$0.01 per conversazione complessa
- Il routing automatico ottimizza i costi usando Haiku il più possibile
