import React, { useState } from 'react';
import HomePage from './pages/HomePage';
import AdminPanel from './pages/AdminPanel';

function App() {
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  return (
    <div className="App">
      {showAdminPanel ? (
        <AdminPanel onBack={() => setShowAdminPanel(false)} />
      ) : (
        <HomePage onShowAdmin={() => setShowAdminPanel(true)} />
      )}
    </div>
  );
}

export default App;