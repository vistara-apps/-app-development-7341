import React from 'react';
import { Coins, Award, Gift } from 'lucide-react';

export function RewardCard({ type, amount, item, name, rarity, timestamp, variant = 'default' }) {
  const getIcon = () => {
    switch (type) {
      case 'eco':
        return <Coins className="w-6 h-6 text-eco-primary" />;
      case 'nft':
        return <Award className="w-6 h-6 text-yellow-500" />;
      default:
        return <Gift className="w-6 h-6 text-eco-accent" />;
    }
  };

  const getTitle = () => {
    if (type === 'eco') return `+${amount} ECOx`;
    if (type === 'nft') return name;
    return 'Reward';
  };

  const getSubtitle = () => {
    if (type === 'eco') return `for recycling ${item}`;
    if (type === 'nft') return `${rarity} NFT Badge`;
    return 'Special reward';
  };

  if (variant === 'placeholder') {
    return (
      <div className="eco-card p-4 animate-pulse">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
          <div className="flex-1">
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-2/3"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="eco-card p-4 hover:shadow-eco-modal transition-shadow">
      <div className="flex items-center space-x-3">
        <div className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
          {getIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-eco-text-primary truncate">
            {getTitle()}
          </h3>
          <p className="text-sm text-eco-text-secondary truncate">
            {getSubtitle()}
          </p>
          <p className="text-xs text-eco-text-secondary mt-1">
            {timestamp}
          </p>
        </div>
      </div>
    </div>
  );
}