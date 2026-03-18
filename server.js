// server.js
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const morgan = require('morgan');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SHARED_SECRET = process.env.JWT_SHARED_SECRET || 'changeme';

app.use(morgan('dev'));
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve UI static
app.use(express.static(path.join(__dirname, 'public')));

// Basic health
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Endpoint per validare JWT inviato da Journey Builder
app.post('/jwt/validate', (req, res) => {
  const token = req.body.token || req.headers['authorization'];
  if (!token) return res.status(400).json({ error: 'missing token' });

  try {
    const decoded = jwt.verify(token.replace('Bearer ', ''), JWT_SHARED_SECRET);
    res.json({ valid: true, decoded });
  } catch (err) {
    res.status(401).json({ valid: false, error: err.message });
  }
});

// Endpoint mock per i campi della DataExtension
app.get('/de-fields', (req, res) => {
  // In produzione, recupera i campi via API SOAP/REST di SFMC
  // Qui mock: puoi modificare l'array con i nomi reali
  res.json([
    'EmailAddress',
    'FirstName',
    'LastName',
    'CustomField1',
    'CustomField2'
  ]);
});

// Callbacks richieste da Journey Builder
app.post('/save', (req, res) => {
  // Riceve la configurazione salvata dell'attività
  console.log('save payload', req.body);
  res.json({ success: true });
});

app.post('/publish', (req, res) => {
  console.log('publish payload', req.body);
  res.json({ success: true });
});

app.post('/validate', (req, res) => {
  console.log('validate payload', req.body);
  res.json({ success: true });
});

// Endpoint di esecuzione della Custom Activity (richiamato da Journey Builder)
app.post('/execute', (req, res) => {
  const contact = req.body.inArguments && req.body.inArguments[0] ? req.body.inArguments[0] : {};
  console.log('Contatto ricevuto:', JSON.stringify(contact, null, 2));
  // Risposta standard Salesforce
  res.json({
    outArguments: [contact],
    executionStatus: 'Completed'
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
