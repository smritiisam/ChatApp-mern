const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

export async function listConversations(userId) {
  const r = await fetch(`${BASE}/conversations?userId=${userId}`);
  return r.json();
}

export async function listMessages(conversationId) {
  const r = await fetch(`${BASE}/conversations/${conversationId}/messages`);
  return r.json();
}

export async function sendMessage(payload) {
  const r = await fetch(`${BASE}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return r.json();
}
