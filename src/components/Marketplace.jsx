import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Gift, ExternalLink, Check, Coins, Leaf, ShoppingBag } from 'lucide-react';

const Marketplace = () => {
  const { ecoBalance, spendTokens } = useApp();
  const [purchasedItems, setPurchasedItems] = useState(new Set());

  const marketplaceItems = [
    {
      id: 1,
      name: '10% Off Eco-Friendly Products',
      description: 'Valid at participating green retailers',
      cost: 50,
      type: 'discount',
      icon: '🌱',
      partner: 'EcoStore'
    },
    {
      id: 2,
      name: 'Plant a Tree',
      description: 'We\'ll plant a tree in your name',
      cost: 100,
      type: 'impact',
      icon: '🌳',
      partner: 'TreeForest Initiative'
    },
    {
      id: 3,
      name: 'Coffee Shop Voucher',
      description: 'Free drink at participating cafes',
      cost: 75,
      type: 'voucher',
      icon: '☕',
      partner: 'Green Bean Cafe'
    },
    {
      id: 4,
      name: 'Carbon Offset Certificate',
      description: '1 ton CO2 equivalent offset',
      cost: 200,
      type: 'impact',
      icon: '🌍',
      partner: 'CarbonZero'
    },
    {
      id: 5,
      name: '20% Off Sustainable Fashion',
      description: 'Discount on eco-conscious clothing',
      cost: 80,
      type: 'discount',
      icon: '👕',
      partner: 'EcoThreads'
    },
    {
      id: 6,
      name: 'Bike Sharing Credit',
      description: '5 free bike rides in your city',
      cost: 60,
      type: 'transport',
      icon: '🚲',
      partner: 'CityBike'
    }
  ];

  const handlePurchase = (item) => {
    if (spendTokens(item.cost)) {
      setPurchasedItems(new Set([...purchasedItems, item.id]));
      // In a real app, this would trigger the actual reward delivery
      alert(`Success! You've redeemed "${item.name}". Check your email for details.`);
    } else {
      alert('Insufficient ECOx tokens. Keep recycling to earn more!');
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'discount':
        return <Gift className="w-4 h-4" />;
      case 'impact':
        return <Leaf className="w-4 h-4" />;
      case 'voucher':
        return <ShoppingBag className="w-4 h-4" />;
      case 'transport':
        return <ExternalLink className="w-4 h-4" />;
      default:
        return <Gift className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'discount':
        return 'bg-blue-100 text-blue-800';
      case 'impact':
        return 'bg-green-100 text-green-800';
      case 'voucher':
        return 'bg-purple-100 text-purple-800';
      case 'transport':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-text-primary mb-2">Rewards Marketplace</h1>
        <p className="text-text-secondary">Redeem your ECOx tokens for amazing rewards</p>
        
        <div className="bg-green-100 rounded-xl p-4 mt-4 flex items-center justify-center space-x-2">
          <Coins className="w-5 h-5 text-green-600" />
          <span className="font-semibold text-green-800">
            Available Balance: {ecoBalance} ECOx
          </span>
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 justify-center">
        {['All', 'Discounts', 'Environmental Impact', 'Vouchers', 'Transport'].map((category) => (
          <button
            key={category}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              category === 'All'
                ? 'bg-primary text-white'
                : 'bg-surface text-text-secondary hover:bg-gray-100'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Marketplace Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {marketplaceItems.map((item) => {
          const isPurchased = purchasedItems.has(item.id);
          const canAfford = ecoBalance >= item.cost;

          return (
            <div key={item.id} className="card hover:shadow-lg transition-all duration-300">
              <div className="flex items-start justify-between mb-3">
                <div className="text-3xl">{item.icon}</div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getTypeColor(item.type)}`}>
                  {getTypeIcon(item.type)}
                  <span className="capitalize">{item.type}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-sm text-text-secondary">{item.description}</p>
                  <p className="text-xs text-text-secondary mt-1">by {item.partner}</p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Coins className="w-4 h-4 text-green-600" />
                    <span className="font-semibold text-green-600">{item.cost} ECOx</span>
                  </div>
                </div>

                <button
                  onClick={() => handlePurchase(item)}
                  disabled={!canAfford || isPurchased}
                  className={`w-full py-3 rounded-lg font-medium transition-all ${
                    isPurchased
                      ? 'bg-green-100 text-green-800 cursor-not-allowed'
                      : canAfford
                      ? 'btn-primary hover:scale-105'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {isPurchased ? (
                    <div className="flex items-center justify-center space-x-2">
                      <Check className="w-4 h-4" />
                      <span>Redeemed</span>
                    </div>
                  ) : canAfford ? (
                    'Redeem Now'
                  ) : (
                    `Need ${item.cost - ecoBalance} more ECOx`
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Call to Action */}
      {ecoBalance < 50 && (
        <div className="card text-center bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Leaf className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="font-semibold text-lg mb-2">Need More ECOx Tokens?</h3>
          <p className="text-text-secondary mb-4">
            Keep recycling to earn more tokens and unlock amazing rewards!
          </p>
          <button className="btn-primary">
            Start Scanning Items
          </button>
        </div>
      )}
    </div>
  );
};

export default Marketplace;