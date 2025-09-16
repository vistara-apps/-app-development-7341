import React, { useState } from 'react';
import { Calendar, Users, Trophy, Target, Clock, MapPin } from 'lucide-react';
import ProgressTracker from './ProgressTracker';

const Campaigns = () => {
  const [joinedCampaigns, setJoinedCampaigns] = useState(new Set([1, 3]));

  const campaigns = [
    {
      id: 1,
      name: 'Plastic-Free July',
      sponsor: 'EcoWorld Foundation',
      description: 'Recycle 30 plastic items this month and earn bonus rewards',
      startDate: '2024-07-01',
      endDate: '2024-07-31',
      participants: 2847,
      target: 30,
      current: 18,
      reward: 500,
      bonusReward: 'Exclusive NFT Badge',
      isActive: true,
      type: 'monthly',
      location: 'Global'
    },
    {
      id: 2,
      name: 'Campus Clean Initiative',
      sponsor: 'Green University',
      description: 'Help make our campus 100% recycling-compliant',
      startDate: '2024-06-15',
      endDate: '2024-08-15',
      participants: 456,
      target: 50,
      current: 0,
      reward: 300,
      bonusReward: 'Campus Store Voucher',
      isActive: true,
      type: 'local',
      location: 'University Campus'
    },
    {
      id: 3,
      name: 'Aluminum Can Challenge',
      sponsor: 'RecycleCorp',
      description: 'Join the community effort to recycle 10,000 aluminum cans',
      startDate: '2024-06-01',
      endDate: '2024-12-31',
      participants: 5623,
      target: 25,
      current: 12,
      reward: 200,
      bonusReward: 'Tree Planting Certificate',
      isActive: true,
      type: 'community',
      location: 'City-wide'
    },
    {
      id: 4,
      name: 'Office Sustainability Week',
      sponsor: 'GreenTech Corp',
      description: 'Corporate challenge for office waste reduction',
      startDate: '2024-07-08',
      endDate: '2024-07-15',
      participants: 234,
      target: 15,
      current: 0,
      reward: 150,
      bonusReward: 'Team Lunch Voucher',
      isActive: false,
      type: 'corporate',
      location: 'Corporate Offices'
    }
  ];

  const handleJoinCampaign = (campaignId) => {
    setJoinedCampaigns(new Set([...joinedCampaigns, campaignId]));
  };

  const getCampaignTypeColor = (type) => {
    switch (type) {
      case 'monthly':
        return 'bg-purple-100 text-purple-800';
      case 'local':
        return 'bg-blue-100 text-blue-800';
      case 'community':
        return 'bg-green-100 text-green-800';
      case 'corporate':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getDaysRemaining = (endDate) => {
    const end = new Date(endDate);
    const now = new Date();
    const diffTime = end - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-text-primary mb-2">Recycling Challenges</h1>
        <p className="text-text-secondary">Join sponsored campaigns and earn extra rewards</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Target className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-text-primary">{joinedCampaigns.size}</div>
          <div className="text-sm text-text-secondary">Active Campaigns</div>
        </div>
        
        <div className="card text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Trophy className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-text-primary">850</div>
          <div className="text-sm text-text-secondary">Bonus ECOx Earned</div>
        </div>
        
        <div className="card text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-text-primary">12k+</div>
          <div className="text-sm text-text-secondary">Community Members</div>
        </div>
      </div>

      {/* Active Campaigns */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Available Campaigns</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {campaigns.map((campaign) => {
            const isJoined = joinedCampaigns.has(campaign.id);
            const daysRemaining = getDaysRemaining(campaign.endDate);
            const isExpired = daysRemaining < 0;

            return (
              <div key={campaign.id} className={`card ${isJoined ? 'border-2 border-green-200 bg-green-50' : ''}`}>
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold text-lg">{campaign.name}</h3>
                        {isJoined && (
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        )}
                      </div>
                      <p className="text-sm text-text-secondary mb-2">{campaign.description}</p>
                      <p className="text-xs text-primary font-medium">by {campaign.sponsor}</p>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${getCampaignTypeColor(campaign.type)}`}>
                      {campaign.type}
                    </div>
                  </div>

                  {/* Progress (for joined campaigns) */}
                  {isJoined && (
                    <div className="bg-white p-3 rounded-lg">
                      <ProgressTracker
                        current={campaign.current}
                        target={campaign.target}
                        label="Your Progress"
                      />
                    </div>
                  )}

                  {/* Campaign Details */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-text-secondary" />
                      <span>{formatDate(campaign.startDate)} - {formatDate(campaign.endDate)}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-text-secondary" />
                      <span>{campaign.participants.toLocaleString()} participants</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-text-secondary" />
                      <span>{campaign.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-text-secondary" />
                      <span>
                        {isExpired ? 'Expired' : `${daysRemaining} days left`}
                      </span>
                    </div>
                  </div>

                  {/* Rewards */}
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded-lg">
                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <span className="text-text-secondary">Base Reward: </span>
                        <span className="font-semibold text-green-600">{campaign.reward} ECOx</span>
                      </div>
                      <div>
                        <span className="text-text-secondary">Bonus: </span>
                        <span className="font-semibold text-purple-600">{campaign.bonusReward}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div>
                    {isJoined ? (
                      <div className="flex items-center justify-center space-x-2 py-3 bg-green-100 text-green-800 rounded-lg font-medium">
                        <Trophy className="w-4 h-4" />
                        <span>Participating</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleJoinCampaign(campaign.id)}
                        disabled={isExpired || !campaign.isActive}
                        className={`w-full py-3 rounded-lg font-medium transition-all ${
                          isExpired || !campaign.isActive
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'btn-primary hover:scale-105'
                        }`}
                      >
                        {isExpired ? 'Campaign Ended' : 'Join Challenge'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Create Campaign CTA */}
      <div className="card text-center bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Target className="w-8 h-8 text-blue-600" />
        </div>
        <h3 className="font-semibold text-lg mb-2">Are you a brand or organization?</h3>
        <p className="text-text-secondary mb-4">
          Create your own recycling campaigns and engage with our community of eco-conscious users.
        </p>
        <button className="btn-primary">
          Become a Sponsor
        </button>
      </div>
    </div>
  );
};

export default Campaigns;