import React from 'react';

export default function TopBar() {
  return (
    <div style={{ height: '50px', borderBottom: '1px solid #ccc', display: 'flex', justifyContent: 'space-between', padding: '0 1rem' }}>
      <span>Message</span>
      <span>Dashboard</span>
    </div>
  );
}
