import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import { useApp } from '../context/AppContext';
import { 
  User, 
  Award, 
  BarChart3, 
  Calendar, 
  MapPin, 
  ExternalLink,
  Edit3,
  Copy,
  Check
} from 'lucide-react';
import RewardCard from './RewardCard';
import ProgressTracker from './ProgressTracker';

const Profile = () => {
  const { address } = useAccount();
  const { 
    ecoBalance, 
    reputationScore, 
    recycleEvents, 
    achievements, 
    totalImpact 
  } = useApp();
  
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatAddress = (addr) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const getMembershipLevel = (reputation) => {
    if (reputation >= 1000) return { level: 'Eco Champion', color: 'text-purple-600', bg: 'bg-purple-100' };
    if (reputation >= 500) return { level: 'Green Guardian', color: 'text-green-600', bg: 'bg-green-100' };
    if (reputation >= 100) return { level: 'Eco Warrior', color: 'text-blue-600', bg: 'bg-blue-100' };
    return { level: 'Green Starter', color: 'text-gray-600', bg: 'bg-gray-100' };
  };

  const membershipLevel = getMembershipLevel(reputationScore);

  const getMonthlyStats = () => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    const monthlyEvents = recycleEvents.filter(event => {
      const eventDate = new Date(event.scanTimestamp);
      return eventDate.getMonth() === currentMonth && eventDate.getFullYear() === currentYear;
    });

    return {
      itemsThisMonth: monthlyEvents.length,
      tokensThisMonth: monthlyEvents.reduce((sum, event) => sum + event.tokenIssued, 0),
      co2ThisMonth: monthlyEvents.reduce((sum, event) => sum + (event.co2Impact || 0.5), 0)
    };
  };

  const monthlyStats = getMonthlyStats();

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'achievements', label: 'Achievements', icon: Award },
    { id: 'history', label: 'History', icon: Calendar },
    { id: 'impact', label: 'Impact', icon: BarChart3 }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <RewardCard 
                variant="eco" 
                title="Total ECOx Earned"
                value={ecoBalance + recycleEvents.reduce((sum, event) => sum + event.tokenIssued, 0)}
                subtitle="lifetime tokens"
              />
              <RewardCard 
                variant="reputation" 
                title="Reputation Score"
                value={reputationScore}
                subtitle="impact points"
              />
            </div>

            {/* Monthly Progress */}
            <div className="card">
              <h3 className="font-semibold text-lg mb-4">This Month's Progress</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{monthlyStats.itemsThisMonth}</div>
                  <div className="text-sm text-text-secondary">Items Recycled</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{monthlyStats.tokensThisMonth}</div>
                  <div className="text-sm text-text-secondary">ECOx Earned</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{monthlyStats.co2ThisMonth.toFixed(1)}kg</div>
                  <div className="text-sm text-text-secondary">CO₂ Saved</div>
                </div>
              </div>
              <ProgressTracker 
                current={monthlyStats.itemsThisMonth}
                target={30}
                label="Monthly Recycling Goal"
              />
            </div>
          </div>
        );

      case 'achievements':
        return (
          <div className="space-y-6">
            {achievements.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="card">
                    <div className="flex items-center space-x-4">
                      <div className="text-4xl">{achievement.badgeUrl}</div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{achievement.name}</h3>
                        <p className="text-sm text-text-secondary">{achievement.description}</p>
                        <p className="text-xs text-text-secondary mt-1">
                          Earned {new Date(achievement.earnedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="card text-center">
                <Award className="w-16 h-16 text-text-secondary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">No Achievements Yet</h3>
                <p className="text-text-secondary">Start recycling to unlock your first achievement!</p>
              </div>
            )}

            {/* Achievement Milestones */}
            <div className="card">
              <h3 className="font-semibold text-lg mb-4">Upcoming Milestones</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">🌿</span>
                    <div>
                      <div className="font-medium">Eco Warrior</div>
                      <div className="text-sm text-text-secondary">Recycle 10 items</div>
                    </div>
                  </div>
                  <div className="text-sm text-text-secondary">
                    {Math.max(0, 10 - totalImpact.itemsRecycled)} more to go
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">🏆</span>
                    <div>
                      <div className="font-medium">Green Champion</div>
                      <div className="text-sm text-text-secondary">Recycle 50 items</div>
                    </div>
                  </div>
                  <div className="text-sm text-text-secondary">
                    {Math.max(0, 50 - totalImpact.itemsRecycled)} more to go
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'history':
        return (
          <div className="space-y-4">
            {recycleEvents.length > 0 ? (
              recycleEvents.map((event) => (
                <div key={event.eventId} className="card">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <Award className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <div className="font-medium">{event.itemName}</div>
                        <div className="text-sm text-text-secondary">{event.materialType}</div>
                        <div className="text-xs text-text-secondary flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>{new Date(event.scanTimestamp).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-green-600">+{event.tokenIssued} ECOx</div>
                      <div className="text-xs text-text-secondary">Verified</div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="card text-center">
                <Calendar className="w-16 h-16 text-text-secondary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">No Activity Yet</h3>
                <p className="text-text-secondary">Start scanning items to see your recycling history!</p>
              </div>
            )}
          </div>
        );

      case 'impact':
        return (
          <div className="space-y-6">
            {/* Environmental Impact */}
            <div className="card">
              <h3 className="font-semibold text-lg mb-4">Environmental Impact</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="font-medium">CO₂ Emissions Saved</div>
                      <div className="text-sm text-text-secondary">Equivalent to planting {totalImpact.treesPlanted} trees</div>
                    </div>
                  </div>
                  <div className="text-xl font-bold text-green-600">{totalImpact.co2Saved.toFixed(1)}kg</div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium">Waste Diverted</div>
                      <div className="text-sm text-text-secondary">From landfills to recycling</div>
                    </div>
                  </div>
                  <div className="text-xl font-bold text-blue-600">{totalImpact.itemsRecycled}</div>
                </div>
              </div>
            </div>

            {/* Impact Visualization */}
            <div className="card">
              <h3 className="font-semibold text-lg mb-4">Impact Visualization</h3>
              <ProgressTracker 
                variant="circular"
                current={totalImpact.co2Saved}
                target={100}
                label="CO₂ Reduction Goal (100kg)"
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="p-4 space-y-6">
      {/* Profile Header */}
      <div className="card">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-16 h-16 eco-gradient rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-text-primary">Your Profile</h1>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-sm text-text-secondary">
                {formatAddress(address)}
              </span>
              <button 
                onClick={copyAddress}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-600" />
                ) : (
                  <Copy className="w-4 h-4 text-text-secondary" />
                )}
              </button>
            </div>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Edit3 className="w-5 h-5 text-text-secondary" />
          </button>
        </div>

        {/* Membership Level */}
        <div className={`${membershipLevel.bg} p-3 rounded-lg flex items-center justify-between`}>
          <div>
            <div className={`font-semibold ${membershipLevel.color}`}>
              {membershipLevel.level}
            </div>
            <div className="text-sm text-text-secondary">
              {reputationScore} reputation points
            </div>
          </div>
          <Award className={`w-6 h-6 ${membershipLevel.color}`} />
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="card p-2">
        <div className="flex space-x-1">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all ${
                activeTab === id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:bg-gray-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm font-medium hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {renderTabContent()}

      {/* External Links */}
      <div className="card">
        <h3 className="font-semibold text-lg mb-4">Learn More</h3>
        <div className="space-y-3">
          <a 
            href="#" 
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div>
              <div className="font-medium">How Recycling Works</div>
              <div className="text-sm text-text-secondary">Learn about our verification process</div>
            </div>
            <ExternalLink className="w-4 h-4 text-text-secondary" />
          </a>
          <a 
            href="#" 
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div>
              <div className="font-medium">Environmental Impact</div>
              <div className="text-sm text-text-secondary">See how your actions make a difference</div>
            </div>
            <ExternalLink className="w-4 h-4 text-text-secondary" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Profile;