const express = require('express');
const router = express.Router();
const pool = require('../db');

router.post('/', async (req, res) => {
  const { conversationId, senderId, body, is_ai } = req.body;
  try {
    const q = `INSERT INTO messages(conversation_id, sender_id, body, is_ai) VALUES($1,$2,$3,$4) RETURNING *`;
    const { rows } = await pool.query(q, [conversationId, senderId, body, is_ai || false]);
    const message = rows[0];
    const io = req.app.get('io');
    io.to(`conversation:${conversationId}`).emit('message_sent', message);
    res.json(message);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'db error' });
  }
});

module.exports = router;
