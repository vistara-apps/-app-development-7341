import React, { useState } from 'react';
import { 
  User, 
  Coins, 
  Award, 
  TrendingUp, 
  Calendar,
  MapPin,
  Share2,
  Download,
  ExternalLink
} from 'lucide-react';

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock user data
  const userProfile = {
    username: 'EcoWarrior2024',
    email: 'user@example.com',
    joinDate: '2024-01-15',
    walletAddress: '0x742d35cc6fa9dc5a9ac56d70ad9e3eceed8dea34',
    stats: {
      ecoBalance: 125.5,
      totalEarned: 1250.75,
      itemsRecycled: 47,
      co2Saved: 23.8,
      reputationScore: 850,
      rank: 156
    }
  };

  const achievements = [
    {
      id: 1,
      name: 'First Scan',
      description: 'Completed your first recycling scan',
      rarity: 'Common',
      earned: true,
      earnedDate: '2024-01-15',
      icon: '🎯'
    },
    {
      id: 2,
      name: 'Plastic Warrior',
      description: 'Recycled 25 plastic items',
      rarity: 'Rare',
      earned: true,
      earnedDate: '2024-01-20',
      icon: '♻️'
    },
    {
      id: 3,
      name: 'Century Club',
      description: 'Recycle 100 items total',
      rarity: 'Epic',
      earned: false,
      progress: 47,
      target: 100,
      icon: '💯'
    },
    {
      id: 4,
      name: 'Carbon Crusher',
      description: 'Save 50kg of CO₂',
      rarity: 'Legendary',
      earned: false,
      progress: 23.8,
      target: 50,
      icon: '🌍'
    }
  ];

  const recentActivity = [
    { type: 'recycle', item: 'Plastic Bottle', reward: 15.5, date: '2 hours ago' },
    { type: 'redeem', item: 'Coffee Discount', cost: 25, date: '1 day ago' },
    { type: 'recycle', item: 'Aluminum Can', reward: 12.0, date: '2 days ago' },
    { type: 'achievement', item: 'Plastic Warrior Badge', date: '3 days ago' },
    { type: 'recycle', item: 'Glass Bottle', reward: 18.5, date: '4 days ago' }
  ];

  const getRarityColor = (rarity) => {
    const colors = {
      'Common': 'bg-gray-100 text-gray-800',
      'Rare': 'bg-blue-100 text-blue-800',
      'Epic': 'bg-purple-100 text-purple-800',
      'Legendary': 'bg-yellow-100 text-yellow-800'
    };
    return colors[rarity] || 'bg-gray-100 text-gray-800';
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'recycle':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'redeem':
        return <Coins className="w-4 h-4 text-eco-primary" />;
      case 'achievement':
        return <Award className="w-4 h-4 text-yellow-500" />;
      default:
        return <div className="w-4 h-4 bg-gray-300 rounded"></div>;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:ml-72">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-eco-text-primary mb-2">
          Profile
        </h1>
        <p className="text-eco-text-secondary">
          Track your recycling journey and environmental impact
        </p>
      </div>

      {/* Profile Header */}
      <div className="eco-card p-6 mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="w-20 h-20 bg-eco-primary bg-opacity-10 rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-eco-primary" />
          </div>
          
          <div className="flex-1">
            <h2 className="text-xl font-bold text-eco-text-primary mb-1">
              {userProfile.username}
            </h2>
            <p className="text-eco-text-secondary mb-2">{userProfile.email}</p>
            <div className="flex items-center space-x-4 text-sm text-eco-text-secondary">
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>Joined {new Date(userProfile.joinDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>Rank #{userProfile.stats.rank}</span>
              </div>
            </div>
          </div>

          <div className="flex space-x-2">
            <button className="eco-button-secondary px-4 py-2">
              <Share2 className="w-4 h-4" />
            </button>
            <button className="eco-button-secondary px-4 py-2">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="eco-card p-4 text-center">
          <Coins className="w-8 h-8 text-eco-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-eco-text-primary">{userProfile.stats.ecoBalance}</p>
          <p className="text-sm text-eco-text-secondary">Current ECOx</p>
        </div>

        <div className="eco-card p-4 text-center">
          <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-eco-text-primary">{userProfile.stats.totalEarned}</p>
          <p className="text-sm text-eco-text-secondary">Total Earned</p>
        </div>

        <div className="eco-card p-4 text-center">
          <div className="text-2xl mb-2">♻️</div>
          <p className="text-2xl font-bold text-eco-text-primary">{userProfile.stats.itemsRecycled}</p>
          <p className="text-sm text-eco-text-secondary">Items Recycled</p>
        </div>

        <div className="eco-card p-4 text-center">
          <div className="text-2xl mb-2">🌍</div>
          <p className="text-2xl font-bold text-eco-text-primary">{userProfile.stats.co2Saved}kg</p>
          <p className="text-sm text-eco-text-secondary">CO₂ Saved</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'overview'
                  ? 'border-eco-primary text-eco-primary'
                  : 'border-transparent text-eco-text-secondary hover:text-eco-text-primary hover:border-gray-300'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('achievements')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'achievements'
                  ? 'border-eco-primary text-eco-primary'
                  : 'border-transparent text-eco-text-secondary hover:text-eco-text-primary hover:border-gray-300'
              }`}
            >
              Achievements
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'activity'
                  ? 'border-eco-primary text-eco-primary'
                  : 'border-transparent text-eco-text-secondary hover:text-eco-text-primary hover:border-gray-300'
              }`}
            >
              Activity
            </button>
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="eco-card p-6">
            <h3 className="font-semibold text-eco-text-primary mb-4">Wallet Information</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-eco-text-secondary">Wallet Address</span>
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-sm text-eco-text-primary">
                    {userProfile.walletAddress.slice(0, 6)}...{userProfile.walletAddress.slice(-4)}
                  </span>
                  <button className="text-eco-primary hover:underline">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-eco-text-secondary">Reputation Score</span>
                <span className="font-semibold text-eco-text-primary">{userProfile.stats.reputationScore}</span>
              </div>
            </div>
          </div>

          <div className="eco-card p-6">
            <h3 className="font-semibold text-eco-text-primary mb-4">Environmental Impact</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-eco-md">
                <div className="text-3xl font-bold text-green-600 mb-1">
                  {userProfile.stats.co2Saved}kg
                </div>
                <p className="text-sm text-green-700">CO₂ Emissions Prevented</p>
                <p className="text-xs text-green-600 mt-1">
                  Equivalent to planting {Math.round(userProfile.stats.co2Saved / 2.3)} trees
                </p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-eco-md">
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  {userProfile.stats.itemsRecycled}
                </div>
                <p className="text-sm text-blue-700">Items Diverted from Landfill</p>
                <p className="text-xs text-blue-600 mt-1">
                  Keep up the great work!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'achievements' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((achievement) => (
            <div 
              key={achievement.id} 
              className={`eco-card p-6 ${achievement.earned ? 'ring-2 ring-eco-primary' : 'opacity-75'}`}
            >
              <div className="flex items-start space-x-4">
                <div className="text-4xl">{achievement.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-semibold text-eco-text-primary">{achievement.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRarityColor(achievement.rarity)}`}>
                      {achievement.rarity}
                    </span>
                  </div>
                  <p className="text-sm text-eco-text-secondary mb-3">{achievement.description}</p>
                  
                  {achievement.earned ? (
                    <div className="flex items-center space-x-2">
                      <Award className="w-4 h-4 text-eco-primary" />
                      <span className="text-sm text-eco-primary font-medium">
                        Earned on {new Date(achievement.earnedDate).toLocaleDateString()}
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-eco-text-secondary">Progress</span>
                        <span className="text-eco-text-primary">
                          {achievement.progress}/{achievement.target}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-eco-primary h-2 rounded-full transition-all duration-500"
                          style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'activity' && (
        <div className="eco-card p-6">
          <h3 className="font-semibold text-eco-text-primary mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-eco-md">
                <div className="flex-shrink-0">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-eco-text-primary">
                    {activity.type === 'recycle' && `Recycled ${activity.item}`}
                    {activity.type === 'redeem' && `Redeemed ${activity.item}`}
                    {activity.type === 'achievement' && `Earned ${activity.item}`}
                  </p>
                  {activity.reward && (
                    <p className="text-sm text-green-600">+{activity.reward} ECOx</p>
                  )}
                  {activity.cost && (
                    <p className="text-sm text-eco-text-secondary">-{activity.cost} ECOx</p>
                  )}
                </div>
                <div className="text-sm text-eco-text-secondary">
                  {activity.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}