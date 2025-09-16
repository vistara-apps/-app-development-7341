import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { 
  Home, 
  Camera, 
  ShoppingBag, 
  User, 
  Building2,
  Leaf
} from 'lucide-react';

export function AppShell({ children }) {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;
  
  return (
    <div className="min-h-screen bg-eco-bg">
      {/* Header */}
      <header className="bg-eco-surface shadow-eco-card border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-eco-primary rounded-full flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-eco-text-primary">GreenLoop</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link 
                to="/b2b" 
                className="hidden sm:block text-sm text-eco-text-secondary hover:text-eco-primary transition-colors"
              >
                Business Portal
              </Link>
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20 sm:pb-4">
        {children}
      </main>

      {/* Mobile Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-eco-surface border-t border-gray-200 sm:hidden">
        <div className="flex justify-around items-center py-2">
          <Link 
            to="/" 
            className={`flex flex-col items-center p-2 ${
              isActive('/') ? 'text-eco-primary' : 'text-eco-text-secondary'
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs mt-1">Home</span>
          </Link>
          
          <Link 
            to="/scan" 
            className={`flex flex-col items-center p-2 ${
              isActive('/scan') ? 'text-eco-primary' : 'text-eco-text-secondary'
            }`}
          >
            <Camera className="w-6 h-6" />
            <span className="text-xs mt-1">Scan</span>
          </Link>
          
          <Link 
            to="/marketplace" 
            className={`flex flex-col items-center p-2 ${
              isActive('/marketplace') ? 'text-eco-primary' : 'text-eco-text-secondary'
            }`}
          >
            <ShoppingBag className="w-6 h-6" />
            <span className="text-xs mt-1">Marketplace</span>
          </Link>
          
          <Link 
            to="/profile" 
            className={`flex flex-col items-center p-2 ${
              isActive('/profile') ? 'text-eco-primary' : 'text-eco-text-secondary'
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-xs mt-1">Profile</span>
          </Link>
          
          <Link 
            to="/b2b" 
            className={`flex flex-col items-center p-2 ${
              isActive('/b2b') ? 'text-eco-primary' : 'text-eco-text-secondary'
            }`}
          >
            <Building2 className="w-6 h-6" />
            <span className="text-xs mt-1">B2B</span>
          </Link>
        </div>
      </nav>

      {/* Desktop Navigation */}
      <nav className="hidden sm:fixed sm:top-20 sm:left-4 sm:w-64 sm:block">
        <div className="eco-card p-4 space-y-2">
          <Link 
            to="/" 
            className={`flex items-center space-x-3 p-3 rounded-eco-md transition-colors ${
              isActive('/') ? 'bg-eco-primary text-white' : 'text-eco-text-secondary hover:bg-gray-100'
            }`}
          >
            <Home className="w-5 h-5" />
            <span>Home</span>
          </Link>
          
          <Link 
            to="/scan" 
            className={`flex items-center space-x-3 p-3 rounded-eco-md transition-colors ${
              isActive('/scan') ? 'bg-eco-primary text-white' : 'text-eco-text-secondary hover:bg-gray-100'
            }`}
          >
            <Camera className="w-5 h-5" />
            <span>Scan Items</span>
          </Link>
          
          <Link 
            to="/marketplace" 
            className={`flex items-center space-x-3 p-3 rounded-eco-md transition-colors ${
              isActive('/marketplace') ? 'bg-eco-primary text-white' : 'text-eco-text-secondary hover:bg-gray-100'
            }`}
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Marketplace</span>
          </Link>
          
          <Link 
            to="/profile" 
            className={`flex items-center space-x-3 p-3 rounded-eco-md transition-colors ${
              isActive('/profile') ? 'bg-eco-primary text-white' : 'text-eco-text-secondary hover:bg-gray-100'
            }`}
          >
            <User className="w-5 h-5" />
            <span>Profile</span>
          </Link>
          
          <Link 
            to="/b2b" 
            className={`flex items-center space-x-3 p-3 rounded-eco-md transition-colors ${
              isActive('/b2b') ? 'bg-eco-primary text-white' : 'text-eco-text-secondary hover:bg-gray-100'
            }`}
          >
            <Building2 className="w-5 h-5" />
            <span>Business Portal</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}