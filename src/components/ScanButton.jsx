import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Scan } from 'lucide-react';

export function ScanButton({ variant = 'default', disabled = false }) {
  if (disabled) {
    return (
      <button 
        disabled
        className="w-full sm:w-auto px-8 py-4 bg-gray-300 text-gray-500 font-semibold rounded-eco-lg cursor-not-allowed"
      >
        <div className="flex items-center justify-center space-x-2">
          <Camera className="w-6 h-6" />
          <span>Scan Item</span>
        </div>
      </button>
    );
  }

  return (
    <Link 
      to="/scan"
      className="inline-block w-full sm:w-auto px-8 py-4 bg-eco-primary hover:bg-opacity-90 text-white font-semibold rounded-eco-lg transition-all duration-150 transform hover:scale-105 shadow-eco-card hover:shadow-eco-modal"
    >
      <div className="flex items-center justify-center space-x-2">
        <div className="relative">
          <Camera className="w-6 h-6" />
          <Scan className="w-3 h-3 absolute -top-1 -right-1 animate-pulse" />
        </div>
        <span>Scan Item</span>
      </div>
    </Link>
  );
}