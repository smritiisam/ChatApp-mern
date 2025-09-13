import React from 'react';

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <div style={{ width: '200px', borderRight: '1px solid #ccc', padding: '1rem' }}>
      <button onClick={() => setActiveTab('chat')}>Chat</button>
      <button onClick={() => setActiveTab('contacts')}>Contacts</button>
    </div>
  );
}
