import React, { useState, useEffect } from 'react';

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [manifest, setManifest] = useState({});
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch('/api/manifest').then(r => r.json()).then(setManifest);
    fetch('/api/dynasty-alerts').then(r => r.json()).then(setAlerts);
  }, []);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'businesses', label: 'Businesses', icon: '🏢' },
    { id: 'projects', label: 'Projects', icon: '📁' },
    { id: 'simulation', label: 'Simulation', icon: '🎯' },
    { id: 'logs', label: 'Logs', icon: '📝' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div>
            <h2>Empire Overview</h2>
            <pre>{JSON.stringify(manifest, null, 2)}</pre>
            <h3>TOP 5 Alerts</h3>
            <ul>
              {alerts.map((alert, i) => (
                <li key={i}>{alert.priority} {alert.file} - {alert.action}</li>
              ))}
            </ul>
          </div>
        );
      case 'businesses':
        return <div><h2>Businesses</h2><p>K.O. Meats, Mill, Lesotho operations</p></div>;
      case 'projects':
        return <div><h2>Projects</h2><p>Recent docs and initiatives</p></div>;
      case 'simulation':
        return <div><h2>Simulation</h2><p>Model runs and projections</p></div>;
      case 'logs':
        return <div><h2>Logs</h2><p>System and audit logs</p></div>;
      default:
        return <div>Select a tab</div>;
    }
  };

  return (
    <div style={{ fontFamily: 'Arial', background: '#0f1419', color: '#e0e0e0', padding: '20px' }}>
      <h1>🎯 NINJA DYNASTY DASHBOARD</h1>
      <div style={{ display: 'flex', borderBottom: '1px solid #333' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              background: activeTab === tab.id ? '#333' : 'transparent',
              border: 'none',
              color: '#e0e0e0',
              padding: '10px 20px',
              cursor: 'pointer'
            }}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>
      <div style={{ padding: '20px' }}>
        {renderTabContent()}
      </div>
    </div>
  );
}

export default App;