import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Home, Scan, ShoppingBag, Target, User, Leaf, Coins } from 'lucide-react';
import { useApp } from '../context/AppContext';

const AppShell = ({ children, currentView, onViewChange, isWalletConnected }) => {
  const { ecoBalance } = useApp();

  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'scan', icon: Scan, label: 'Scan' },
    { id: 'marketplace', icon: ShoppingBag, label: 'Rewards' },
    { id: 'campaigns', icon: Target, label: 'Challenges' },
    { id: 'profile', icon: User, label: 'Profile' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 eco-gradient rounded-lg flex items-center justify-center">
              <Leaf className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-text-primary">GreenLoop</h1>
              <p className="text-xs text-text-secondary">Recycle • Earn • Impact</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {isWalletConnected && (
              <div className="flex items-center space-x-2 bg-green-100 px-3 py-2 rounded-lg">
                <Coins className="w-4 h-4 text-green-600" />
                <span className="font-semibold text-green-800">{ecoBalance} ECOx</span>
              </div>
            )}
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-200 px-4 py-2">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-around">
            {navItems.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => onViewChange(id)}
                className={`flex flex-col items-center space-y-1 py-2 px-3 rounded-lg transition-all duration-200 ${
                  currentView === id
                    ? 'text-primary bg-green-50'
                    : 'text-text-secondary hover:text-primary'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default AppShell;