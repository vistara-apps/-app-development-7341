import React from 'react';
import { Link } from 'react-router-dom';
import { RewardCard } from '../components/RewardCard';
import { ProgressTracker } from '../components/ProgressTracker';
import { SponsorBanner } from '../components/SponsorBanner';
import { ScanButton } from '../components/ScanButton';
import { 
  Camera, 
  TrendingUp, 
  Coins, 
  Award,
  Recycle,
  Leaf
} from 'lucide-react';

export function HomePage() {
  // Mock data - in real app, this would come from state management/API
  const userStats = {
    ecoBalance: 125.5,
    itemsRecycled: 47,
    co2Saved: 23.8,
    reputationScore: 850
  };

  const recentRewards = [
    { type: 'eco', amount: 15.5, item: 'Plastic Bottle', timestamp: '2 hours ago' },
    { type: 'nft', name: 'Green Warrior', rarity: 'Rare', timestamp: '1 day ago' },
    { type: 'eco', amount: 8.2, item: 'Aluminum Can', timestamp: '2 days ago' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:ml-72">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-eco-text-primary mb-2">
          Welcome back, Recycler! 🌱
        </h1>
        <p className="text-eco-text-secondary">
          Ready to make an impact today? Scan recyclables to earn ECOx tokens.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="eco-card p-4 text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-eco-primary bg-opacity-10 rounded-full mx-auto mb-2">
            <Coins className="w-6 h-6 text-eco-primary" />
          </div>
          <p className="text-2xl font-bold text-eco-text-primary">{userStats.ecoBalance}</p>
          <p className="text-sm text-eco-text-secondary">ECOx Tokens</p>
        </div>

        <div className="eco-card p-4 text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-eco-accent bg-opacity-10 rounded-full mx-auto mb-2">
            <Recycle className="w-6 h-6 text-eco-accent" />
          </div>
          <p className="text-2xl font-bold text-eco-text-primary">{userStats.itemsRecycled}</p>
          <p className="text-sm text-eco-text-secondary">Items Recycled</p>
        </div>

        <div className="eco-card p-4 text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-green-500 bg-opacity-10 rounded-full mx-auto mb-2">
            <Leaf className="w-6 h-6 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-eco-text-primary">{userStats.co2Saved}kg</p>
          <p className="text-sm text-eco-text-secondary">CO₂ Saved</p>
        </div>

        <div className="eco-card p-4 text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-yellow-500 bg-opacity-10 rounded-full mx-auto mb-2">
            <Award className="w-6 h-6 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold text-eco-text-primary">{userStats.reputationScore}</p>
          <p className="text-sm text-eco-text-secondary">Reputation</p>
        </div>
      </div>

      {/* Main Action */}
      <div className="text-center mb-8">
        <ScanButton />
        <p className="text-sm text-eco-text-secondary mt-2">
          Scan any recyclable item to earn ECOx tokens instantly
        </p>
      </div>

      {/* Progress Section */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-eco-text-primary mb-4">Your Progress</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ProgressTracker 
            variant="circular"
            title="Monthly Goal"
            current={47}
            target={100}
            label="items recycled"
          />
          <ProgressTracker 
            variant="linear"
            title="Weekly Challenge"
            current={12}
            target={20}
            label="plastic bottles"
          />
        </div>
      </div>

      {/* Recent Rewards */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-eco-text-primary">Recent Rewards</h2>
          <Link to="/profile" className="text-eco-primary text-sm hover:underline">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recentRewards.map((reward, index) => (
            <RewardCard key={index} {...reward} />
          ))}
        </div>
      </div>

      {/* Sponsor Banners */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-eco-text-primary mb-4">Featured Campaigns</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SponsorBanner 
            variant="featured"
            sponsor="EcoCity Initiative"
            campaign="Plastic-Free July"
            reward="2x ECOx Rewards"
            description="Double rewards for all plastic recycling this month!"
          />
          <SponsorBanner 
            variant="default"
            sponsor="GreenTech Corp"
            campaign="Electronics Recycling"
            reward="50 ECOx Bonus"
            description="Special bonus for electronic waste recycling"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Link to="/scan" className="eco-card p-4 text-center hover:shadow-eco-modal transition-shadow">
          <Camera className="w-8 h-8 text-eco-primary mx-auto mb-2" />
          <p className="text-sm font-medium text-eco-text-primary">Scan Item</p>
        </Link>
        
        <Link to="/marketplace" className="eco-card p-4 text-center hover:shadow-eco-modal transition-shadow">
          <TrendingUp className="w-8 h-8 text-eco-accent mx-auto mb-2" />
          <p className="text-sm font-medium text-eco-text-primary">Marketplace</p>
        </Link>
        
        <Link to="/profile" className="eco-card p-4 text-center hover:shadow-eco-modal transition-shadow">
          <Award className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
          <p className="text-sm font-medium text-eco-text-primary">Achievements</p>
        </Link>
        
        <Link to="/b2b" className="eco-card p-4 text-center hover:shadow-eco-modal transition-shadow">
          <Leaf className="w-8 h-8 text-green-500 mx-auto mb-2" />
          <p className="text-sm font-medium text-eco-text-primary">Impact Report</p>
        </Link>
      </div>
    </div>
  );
}