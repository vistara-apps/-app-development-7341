import React from 'react';
import { useApp } from '../context/AppContext';
import { Scan, Leaf, Award, TrendingUp, Coins, TreePine, Wind } from 'lucide-react';
import RewardCard from './RewardCard';
import ProgressTracker from './ProgressTracker';

const Dashboard = () => {
  const { 
    ecoBalance, 
    reputationScore, 
    recycleEvents, 
    achievements, 
    totalImpact,
    isConnected 
  } = useApp();

  if (!isConnected) {
    return (
      <div className="p-6 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-32 h-32 eco-gradient rounded-full flex items-center justify-center mx-auto mb-6">
            <Leaf className="text-white w-16 h-16" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-4">Welcome to GreenLoop</h2>
          <p className="text-text-secondary mb-6">
            Connect your wallet to start recycling, earning ECOx tokens, and making a positive environmental impact.
          </p>
          <div className="grid grid-cols-1 gap-4 text-left">
            <div className="card">
              <div className="flex items-center space-x-3">
                <Scan className="w-8 h-8 text-primary" />
                <div>
                  <h3 className="font-semibold">Scan & Earn</h3>
                  <p className="text-sm text-text-secondary">Scan recyclables with your camera</p>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="flex items-center space-x-3">
                <Coins className="w-8 h-8 text-primary" />
                <div>
                  <h3 className="font-semibold">Earn ECOx Tokens</h3>
                  <p className="text-sm text-text-secondary">Get rewarded for every verified item</p>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="flex items-center space-x-3">
                <Award className="w-8 h-8 text-primary" />
                <div>
                  <h3 className="font-semibold">Unlock Rewards</h3>
                  <p className="text-sm text-text-secondary">Redeem tokens for discounts & prizes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const recentEvents = recycleEvents.slice(0, 3);

  return (
    <div className="p-4 space-y-6">
      {/* Impact Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Leaf className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-text-primary">{totalImpact.itemsRecycled}</div>
          <div className="text-sm text-text-secondary">Items Recycled</div>
        </div>
        
        <div className="card text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Wind className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-text-primary">{totalImpact.co2Saved.toFixed(1)}kg</div>
          <div className="text-sm text-text-secondary">CO₂ Saved</div>
        </div>
        
        <div className="card text-center">
          <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <TreePine className="w-6 h-6 text-amber-600" />
          </div>
          <div className="text-2xl font-bold text-text-primary">{totalImpact.treesPlanted}</div>
          <div className="text-sm text-text-secondary">Trees Planted</div>
        </div>
      </div>

      {/* Balance & Reputation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <RewardCard 
          variant="eco" 
          title="ECOx Balance"
          value={ecoBalance}
          subtitle="tokens earned"
        />
        <RewardCard 
          variant="reputation" 
          title="Reputation Score"
          value={reputationScore}
          subtitle="impact points"
        />
      </div>

      {/* Progress Tracker */}
      <div className="card">
        <h3 className="font-semibold text-lg mb-4 flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-primary" />
          Your Progress
        </h3>
        <ProgressTracker 
          current={totalImpact.itemsRecycled}
          target={50}
          label="Next Achievement: Green Champion"
        />
      </div>

      {/* Recent Activity */}
      {recentEvents.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-lg mb-4 flex items-center">
            <Scan className="w-5 h-5 mr-2 text-primary" />
            Recent Activity
          </h3>
          <div className="space-y-3">
            {recentEvents.map((event) => (
              <div key={event.eventId} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-200 rounded-lg flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-green-700" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">{event.itemName}</div>
                    <div className="text-xs text-text-secondary">{event.materialType}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-green-600">+{event.tokenIssued} ECOx</div>
                  <div className="text-xs text-text-secondary">
                    {new Date(event.scanTimestamp).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Achievements */}
      {achievements.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-lg mb-4 flex items-center">
            <Award className="w-5 h-5 mr-2 text-primary" />
            Recent Achievements
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {achievements.slice(-2).map((achievement) => (
              <div key={achievement.id} className="flex items-center space-x-3 p-3 bg-amber-50 rounded-lg">
                <div className="text-2xl">{achievement.badgeUrl}</div>
                <div>
                  <div className="font-medium text-sm">{achievement.name}</div>
                  <div className="text-xs text-text-secondary">{achievement.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button className="card hover:shadow-lg transition-all duration-300 text-left group">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 eco-gradient rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Scan className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-semibold">Scan New Item</div>
              <div className="text-sm text-text-secondary">Start recycling now</div>
            </div>
          </div>
        </button>
        
        <button className="card hover:shadow-lg transition-all duration-300 text-left group">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-semibold">View Rewards</div>
              <div className="text-sm text-text-secondary">Redeem your tokens</div>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};

export default Dashboard;