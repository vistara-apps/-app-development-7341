import React from 'react';
import { Coins, Star, Trophy } from 'lucide-react';

const RewardCard = ({ variant = 'eco', title, value, subtitle, className = '' }) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'eco':
        return {
          bg: 'bg-gradient-to-br from-green-500 to-emerald-600',
          icon: Coins,
          iconBg: 'bg-green-400',
          textColor: 'text-white'
        };
      case 'reputation':
        return {
          bg: 'bg-gradient-to-br from-purple-500 to-indigo-600',
          icon: Star,
          iconBg: 'bg-purple-400',
          textColor: 'text-white'
        };
      case 'nft':
        return {
          bg: 'bg-gradient-to-br from-amber-500 to-orange-600',
          icon: Trophy,
          iconBg: 'bg-amber-400',
          textColor: 'text-white'
        };
      default:
        return {
          bg: 'bg-surface',
          icon: Coins,
          iconBg: 'bg-gray-100',
          textColor: 'text-text-primary'
        };
    }
  };

  const styles = getVariantStyles();
  const Icon = styles.icon;

  return (
    <div className={`${styles.bg} rounded-xl p-6 ${styles.textColor} ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${styles.iconBg} rounded-lg flex items-center justify-center`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      
      <div className="space-y-1">
        <h3 className="text-sm font-medium opacity-90">{title}</h3>
        <div className="text-3xl font-bold">{value}</div>
        <p className="text-sm opacity-75">{subtitle}</p>
      </div>
    </div>
  );
};

export default RewardCard;