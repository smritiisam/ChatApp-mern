import React, { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import TopBar from './components/TopBar.jsx';
import ChatWindow from './components/ChatWindow.jsx';
import Contacts from './components/Contacts.jsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('chat');
  return (
    <div style={{ display: 'flex', height: '100vh', flexDirection: 'column' }}>
      <TopBar />
      <div style={{ display: 'flex', flex: 1 }}>
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        {activeTab === 'chat' ? <ChatWindow /> : <Contacts />}
      </div>
    </div>
  );
}
