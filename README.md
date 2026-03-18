# Custom Activity per Salesforce Marketing Cloud

Questo progetto è un template base per sviluppare una Custom Activity per Journey Builder di Salesforce Marketing Cloud, utilizzando Node.js.

## Struttura

- `server.js`: server Express che espone endpoint richiesti da Marketing Cloud.
- `public/`: UI front-end per la configurazione dell'attività.
- `.env.example`: esempio di variabili ambiente.
- `package.json`: dipendenze e script.

## Avvio locale

1. Copia `.env.example` in `.env` e personalizza le variabili.
2. Installa le dipendenze:
   ```zsh
   npm install
   ```
3. Avvia il server:
   ```zsh
   npm start
   ```

## Endpoints principali

- `/health`: verifica funzionamento.
- `/jwt/validate`: validazione JWT.
- `/save`, `/publish`, `/validate`: callback richiesti da Journey Builder.

## Note

Per il deploy, la custom activity deve essere pubblicamente accessibile (es. su Heroku, Vercel, AWS, ecc.) e configurata nel manifest di Marketing Cloud.
