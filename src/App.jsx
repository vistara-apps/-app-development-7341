import React, { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import Scanner from './components/Scanner';
import Marketplace from './components/Marketplace';
import Profile from './components/Profile';
import Campaigns from './components/Campaigns';
import { AppProvider } from './context/AppContext';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const { isConnected } = useAccount();

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'scan':
        return <Scanner onComplete={() => setCurrentView('dashboard')} />;
      case 'marketplace':
        return <Marketplace />;
      case 'campaigns':
        return <Campaigns />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppProvider>
      <AppShell 
        currentView={currentView} 
        onViewChange={setCurrentView}
        isWalletConnected={isConnected}
      >
        {renderView()}
      </AppShell>
    </AppProvider>
  );
}

export default App;