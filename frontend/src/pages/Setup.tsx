import React from 'react';

export default function Setup() {
  return (
    <div style={{ padding: 24, maxWidth: 900, margin: '0 auto' }}>
      <h1>NTasks Setup</h1>
      <p>Connect Microsoft to enable Teams/Planner (will be wired in PR#2).</p>
      <a href="/integrations/microsoft/auth">
        <button>Connect Microsoft</button>
      </a>
    </div>
  );
}
