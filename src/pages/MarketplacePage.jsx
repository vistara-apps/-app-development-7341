import React, { useState } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { 
  ShoppingBag, 
  Coins, 
  Gift, 
  ExternalLink,
  Star,
  Truck,
  Leaf,
  Zap
} from 'lucide-react';

export function MarketplacePage() {
  const [activeTab, setActiveTab] = useState('offers');
  const [purchaseInProgress, setPurchaseInProgress] = useState(null);
  const { createSession } = usePaymentContext();

  const userBalance = 125.5; // Mock ECOx balance

  const offers = [
    {
      id: 1,
      title: '20% Off Sustainable Products',
      merchant: 'EcoStore',
      cost: 50,
      type: 'discount',
      description: 'Get 20% off any sustainable product in our store',
      category: 'Shopping',
      validUntil: '2024-02-15',
      icon: <ShoppingBag className="w-6 h-6" />
    },
    {
      id: 2,
      title: 'Carbon Offset - 1 Ton CO₂',
      merchant: 'GreenOffset',
      cost: 100,
      type: 'carbon',
      description: 'Offset 1 ton of CO₂ through verified forestry projects',
      category: 'Environmental',
      validUntil: '2024-12-31',
      icon: <Leaf className="w-6 h-6" />
    },
    {
      id: 3,
      title: 'Free Coffee at GreenBean Café',
      merchant: 'GreenBean Café',
      cost: 25,
      type: 'service',
      description: 'Redeem for one free coffee of your choice',
      category: 'Food & Drink',
      validUntil: '2024-03-01',
      icon: <Gift className="w-6 h-6" />
    },
    {
      id: 4,
      title: 'Electric Bike Rental - 1 Day',
      merchant: 'EcoRide',
      cost: 75,
      type: 'service',
      description: 'One day electric bike rental for eco-friendly transport',
      category: 'Transportation',
      validUntil: '2024-06-30',
      icon: <Truck className="w-6 h-6" />
    }
  ];

  const dexOffers = [
    {
      id: 1,
      pair: 'ECOx/USDC',
      rate: '1 ECOx = $0.85',
      liquidity: '$50,000',
      platform: 'Uniswap',
      icon: <Coins className="w-6 h-6" />
    },
    {
      id: 2,
      pair: 'ECOx/ETH',
      rate: '1 ECOx = 0.0004 ETH',
      liquidity: '$25,000',
      platform: 'SushiSwap',
      icon: <Zap className="w-6 h-6" />
    }
  ];

  const handleRedemption = async (offer) => {
    if (userBalance < offer.cost) {
      alert('Insufficient ECOx balance');
      return;
    }

    setPurchaseInProgress(offer.id);
    
    try {
      // In a real app, this would interact with smart contracts
      await createSession();
      alert(`Successfully redeemed: ${offer.title}`);
    } catch (error) {
      alert('Redemption failed. Please try again.');
    } finally {
      setPurchaseInProgress(null);
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Shopping': 'bg-blue-100 text-blue-800',
      'Environmental': 'bg-green-100 text-green-800',
      'Food & Drink': 'bg-orange-100 text-orange-800',
      'Transportation': 'bg-purple-100 text-purple-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:ml-72">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-eco-text-primary mb-2">
          Marketplace
        </h1>
        <p className="text-eco-text-secondary">
          Redeem your ECOx tokens for rewards and trade on decentralized exchanges
        </p>
      </div>

      {/* Balance Card */}
      <div className="eco-card p-6 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-eco-text-primary">Your ECOx Balance</h2>
            <p className="text-3xl font-bold text-eco-primary">{userBalance} ECOx</p>
          </div>
          <div className="w-16 h-16 bg-eco-primary bg-opacity-10 rounded-full flex items-center justify-center">
            <Coins className="w-8 h-8 text-eco-primary" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('offers')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'offers'
                  ? 'border-eco-primary text-eco-primary'
                  : 'border-transparent text-eco-text-secondary hover:text-eco-text-primary hover:border-gray-300'
              }`}
            >
              Redemption Offers
            </button>
            <button
              onClick={() => setActiveTab('dex')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'dex'
                  ? 'border-eco-primary text-eco-primary'
                  : 'border-transparent text-eco-text-secondary hover:text-eco-text-primary hover:border-gray-300'
              }`}
            >
              DEX Trading
            </button>
          </nav>
        </div>
      </div>

      {/* Redemption Offers Tab */}
      {activeTab === 'offers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <div key={offer.id} className="eco-card p-6 hover:shadow-eco-modal transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-eco-primary bg-opacity-10 rounded-eco-md flex items-center justify-center">
                    {offer.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-eco-text-primary line-clamp-2">
                      {offer.title}
                    </h3>
                    <p className="text-sm text-eco-text-secondary">{offer.merchant}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(offer.category)}`}>
                  {offer.category}
                </span>
              </div>

              <p className="text-sm text-eco-text-secondary mb-4 line-clamp-3">
                {offer.description}
              </p>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-1">
                  <Coins className="w-4 h-4 text-eco-primary" />
                  <span className="font-semibold text-eco-primary">{offer.cost} ECOx</span>
                </div>
                <span className="text-xs text-eco-text-secondary">
                  Valid until {new Date(offer.validUntil).toLocaleDateString()}
                </span>
              </div>

              <button
                onClick={() => handleRedemption(offer)}
                disabled={userBalance < offer.cost || purchaseInProgress === offer.id}
                className={`w-full py-3 px-4 rounded-eco-md font-medium transition-all ${
                  userBalance < offer.cost
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : purchaseInProgress === offer.id
                    ? 'bg-eco-primary bg-opacity-70 text-white cursor-not-allowed'
                    : 'eco-button-primary'
                }`}
              >
                {purchaseInProgress === offer.id ? 'Processing...' : 
                 userBalance < offer.cost ? 'Insufficient Balance' : 'Redeem Now'}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* DEX Trading Tab */}
      {activeTab === 'dex' && (
        <div className="space-y-6">
          <div className="eco-card p-6">
            <h2 className="text-lg font-semibold text-eco-text-primary mb-4">
              Trade ECOx on Decentralized Exchanges
            </h2>
            <p className="text-eco-text-secondary mb-6">
              Exchange your ECOx tokens for other cryptocurrencies on various DEX platforms
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {dexOffers.map((dex) => (
                <div key={dex.id} className="border border-gray-200 rounded-eco-lg p-4 hover:border-eco-primary transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-eco-accent bg-opacity-10 rounded-eco-md flex items-center justify-center">
                        {dex.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-eco-text-primary">{dex.pair}</h3>
                        <p className="text-sm text-eco-text-secondary">{dex.platform}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">Best Rate</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-eco-text-secondary">Current Rate:</span>
                      <span className="text-sm font-medium text-eco-text-primary">{dex.rate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-eco-text-secondary">Liquidity:</span>
                      <span className="text-sm font-medium text-eco-text-primary">{dex.liquidity}</span>
                    </div>
                  </div>

                  <button className="w-full eco-button-secondary py-2">
                    <div className="flex items-center justify-center space-x-2">
                      <span>Trade on {dex.platform}</span>
                      <ExternalLink className="w-4 h-4" />
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="eco-card p-6">
            <h3 className="font-semibold text-eco-text-primary mb-4">Quick Swap</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-eco-text-primary mb-2">
                  From
                </label>
                <div className="relative">
                  <input 
                    type="number" 
                    placeholder="0.00"
                    className="eco-input pr-16"
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <span className="text-sm font-medium text-eco-text-secondary">ECOx</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-eco-text-primary mb-2">
                  To (Estimated)
                </label>
                <div className="relative">
                  <input 
                    type="number" 
                    placeholder="0.00"
                    className="eco-input pr-16"
                    disabled
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <select className="text-sm font-medium text-eco-text-secondary bg-transparent border-none">
                      <option>USDC</option>
                      <option>ETH</option>
                      <option>MATIC</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <button className="w-full eco-button-primary mt-6 py-3">
              Connect Wallet to Swap
            </button>
          </div>
        </div>
      )}
    </div>
  );
}