import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';
import { sendMessage } from '../services/api.js';

const socket = io('http://localhost:4000');

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    socket.emit('join_conversation', { conversationId: 1 });
    socket.on('message_sent', (msg) => setMessages((prev) => [...prev, msg]));
    return () => {
      socket.emit('leave_conversation', { conversationId: 1 });
    };
  }, []);

  async function handleSend() {
    const msg = await sendMessage({ conversationId: 1, senderId: 1, body: text });
    setText('');
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {messages.map((m, idx) => <div key={idx}>{m.body}</div>)}
      </div>
      <div style={{ display: 'flex' }}>
        <input value={text} onChange={(e) => setText(e.target.value)} style={{ flex: 1 }} />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}
