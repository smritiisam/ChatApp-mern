const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/messages', require('./routes/messages'));
// add other routes: users, contacts, conversations, ai

app.get('/api/health', (req, res) => res.json({ ok: true }));

module.exports = app;
