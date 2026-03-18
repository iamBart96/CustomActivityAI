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

// Helper: extract token from header, body or query
function extractToken(req) {
  // Authorization header: 'Bearer <token>'
  const auth = req.headers['authorization'] || req.headers['Authorization'];
  if (auth) return auth;
  if (req.body && req.body.token) return req.body.token;
  if (req.query && (req.query.token || req.query.jwt)) return req.query.token || req.query.jwt;
  return null;
}

// Middleware to verify JWT and attach decoded payload to req.jwt
function verifyJwt(req, res, next) {
  const raw = extractToken(req);
  if (!raw) return res.status(401).json({ error: 'missing token' });

  const token = String(raw).replace(/^Bearer\s+/i, '').trim();

  try {
    const decoded = jwt.verify(token, JWT_SHARED_SECRET);
    // Basic claim checks (guide suggests validating issuer/audience as needed)
    if (!decoded || !decoded.iss) {
      console.warn('JWT missing expected claims', decoded);
      return res.status(401).json({ error: 'invalid token claims' });
    }
    req.jwt = decoded;
    // useful for debugging in dev only
    console.log('JWT verified for request:', { iss: decoded.iss, sub: decoded.sub });
    next();
  } catch (err) {
    console.warn('JWT verification failed:', err.message);
    return res.status(401).json({ error: 'invalid token', message: err.message });
  }
}

// Serve UI static
app.use(express.static(path.join(__dirname, 'public')));

// Basic health
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Endpoint per validare JWT inviato da Journey Builder
app.post('/jwt/validate', (req, res) => {
  const raw = extractToken(req);
  if (!raw) return res.status(400).json({ error: 'missing token' });
  const token = String(raw).replace(/^Bearer\s+/i, '').trim();
  try {
    const decoded = jwt.verify(token, JWT_SHARED_SECRET);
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
app.post('/save', verifyJwt, (req, res) => {
  // Riceve la configurazione salvata dell'attività
  console.log('save payload', req.body, 'jwt:', req.jwt && { iss: req.jwt.iss, sub: req.jwt.sub });
  res.json({ success: true });
});

app.post('/publish', verifyJwt, (req, res) => {
  console.log('publish payload', req.body, 'jwt:', req.jwt && { iss: req.jwt.iss, sub: req.jwt.sub });
  res.json({ success: true });
});

app.post('/validate', verifyJwt, (req, res) => {
  console.log('validate payload', req.body, 'jwt:', req.jwt && { iss: req.jwt.iss, sub: req.jwt.sub });
  res.json({ success: true });
});

// Endpoint di esecuzione della Custom Activity (richiamato da Journey Builder)
app.post('/execute', verifyJwt, (req, res) => {
  const contact = req.body.inArguments && req.body.inArguments[0] ? req.body.inArguments[0] : {};
  console.log('Contatto ricevuto:', JSON.stringify(contact, null, 2), 'jwt:', req.jwt && { iss: req.jwt.iss, sub: req.jwt.sub });
  // Risposta standard Salesforce
  res.json({
    outArguments: [contact],
    executionStatus: 'Completed'
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
