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


## `config.json`

Per registrare la custom activity in Marketing Cloud è necessario esporre un `config.json` (qui in `public/config.json`). Quando registri l'endpoint nell'Installed Package di Marketing Cloud, punta l'URL pubblico alla root dell'app (es. `https://your-host.example.com/`) in modo che Marketing Cloud trovi `config.json` automaticamente.

Esempio di campi principali già presenti nel progetto: `configurationArguments.save`, `configurationArguments.publish`, `configurationArguments.validate` che corrispondono agli endpoint esposti dal server.

## Note

## Test locale rapido

1. Avvia il server in locale:

```bash
npm install
npm start
```

2. Apri `http://localhost:3000/` e verifica che la UI carichi i campi della Data Extension (endpoint `/de-fields`).

3. Per registrare l'app in Marketing Cloud, carica l'URL pubblico dove è ospitata e assicurati che `config.json` sia raggiungibile.

## Note aggiuntive

- `public/js/customActivity.js` usa Postmonger per ricevere l'evento `initActivity`, popolare la UI e inviare `updateActivity` quando si salva la configurazione.
- Se vuoi, posso aggiungere un'icona `public/icon.png` e i dettagli di `manifest.json`/`config.json` per corrispondere al pacchetto di installazione.
 - Ho aggiunto `public/images/icon.svg` e aggiornato `public/config.json` per puntare all'icona (richiesto dalla guida).

Per il deploy, la custom activity deve essere pubblicamente accessibile (es. su Heroku, Vercel, AWS, ecc.) e configurata nel manifest di Marketing Cloud.
