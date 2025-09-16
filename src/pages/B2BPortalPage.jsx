import React, { useState } from 'react';
import { B2BPortalTable } from '../components/B2BPortalTable';
import { 
  Building2, 
  PlusCircle, 
  TrendingUp, 
  Users, 
  Coins,
  Target,
  Calendar,
  BarChart3
} from 'lucide-react';

export function B2BPortalPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showCreateCampaign, setShowCreateCampaign] = useState(false);

  // Mock B2B data
  const dashboardStats = {
    activeCampaigns: 3,
    totalUsers: 1250,
    tokensDistributed: 15750,
    co2Impact: 125.8
  };

  const campaigns = [
    {
      id: 1,
      name: 'Plastic-Free July',
      status: 'Active',
      startDate: '2024-07-01',
      endDate: '2024-07-31',
      budget: 5000,
      spent: 3250,
      participants: 450,
      itemsRecycled: 1250
    },
    {
      id: 2,
      name: 'Electronics Recycling Drive',
      status: 'Active',
      startDate: '2024-06-15',
      endDate: '2024-08-15',
      budget: 10000,
      spent: 4500,
      participants: 180,
      itemsRecycled: 320
    },
    {
      id: 3,
      name: 'Spring Clean Challenge',
      status: 'Completed',
      startDate: '2024-03-01',
      endDate: '2024-03-31',
      budget: 7500,
      spent: 7500,
      participants: 680,
      itemsRecycled: 2100
    }
  ];

  const analyticsData = [
    { metric: 'Total Participants', value: '1,250', change: '+12%', trend: 'up' },
    { metric: 'Items Recycled', value: '3,670', change: '+25%', trend: 'up' },
    { metric: 'ECOx Distributed', value: '15,750', change: '+18%', trend: 'up' },
    { metric: 'CO₂ Impact', value: '125.8 kg', change: '+22%', trend: 'up' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:ml-72">
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-eco-text-primary mb-2">
              Business Portal
            </h1>
            <p className="text-eco-text-secondary">
              Create campaigns, track impact, and engage communities in sustainability
            </p>
          </div>
          
          <button 
            onClick={() => setShowCreateCampaign(true)}
            className="eco-button-primary"
          >
            <div className="flex items-center space-x-2">
              <PlusCircle className="w-5 h-5" />
              <span>Create Campaign</span>
            </div>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="eco-card p-4 text-center">
          <div className="w-12 h-12 bg-eco-accent bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-2">
            <Target className="w-6 h-6 text-eco-accent" />
          </div>
          <p className="text-2xl font-bold text-eco-text-primary">{dashboardStats.activeCampaigns}</p>
          <p className="text-sm text-eco-text-secondary">Active Campaigns</p>
        </div>

        <div className="eco-card p-4 text-center">
          <div className="w-12 h-12 bg-eco-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-2">
            <Users className="w-6 h-6 text-eco-primary" />
          </div>
          <p className="text-2xl font-bold text-eco-text-primary">{dashboardStats.totalUsers.toLocaleString()}</p>
          <p className="text-sm text-eco-text-secondary">Engaged Users</p>
        </div>

        <div className="eco-card p-4 text-center">
          <div className="w-12 h-12 bg-yellow-500 bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-2">
            <Coins className="w-6 h-6 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold text-eco-text-primary">{dashboardStats.tokensDistributed.toLocaleString()}</p>
          <p className="text-sm text-eco-text-secondary">ECOx Distributed</p>
        </div>

        <div className="eco-card p-4 text-center">
          <div className="w-12 h-12 bg-green-500 bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-2">
            <TrendingUp className="w-6 h-6 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-eco-text-primary">{dashboardStats.co2Impact}kg</p>
          <p className="text-sm text-eco-text-secondary">CO₂ Impact</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'dashboard'
                  ? 'border-eco-primary text-eco-primary'
                  : 'border-transparent text-eco-text-secondary hover:text-eco-text-primary hover:border-gray-300'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('campaigns')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'campaigns'
                  ? 'border-eco-primary text-eco-primary'
                  : 'border-transparent text-eco-text-secondary hover:text-eco-text-primary hover:border-gray-300'
              }`}
            >
              Campaigns
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'analytics'
                  ? 'border-eco-primary text-eco-primary'
                  : 'border-transparent text-eco-text-secondary hover:text-eco-text-primary hover:border-gray-300'
              }`}
            >
              Analytics
            </button>
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="eco-card p-6">
              <h3 className="font-semibold text-eco-text-primary mb-4">Recent Campaign Performance</h3>
              <div className="space-y-4">
                {campaigns.slice(0, 2).map((campaign) => (
                  <div key={campaign.id} className="border-l-4 border-eco-primary pl-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-eco-text-primary">{campaign.name}</h4>
                        <p className="text-sm text-eco-text-secondary">{campaign.participants} participants</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        campaign.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {campaign.status}
                      </span>
                    </div>
                    <div className="mt-2">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-eco-text-secondary">Budget Usage</span>
                        <span className="text-eco-text-primary">{Math.round((campaign.spent / campaign.budget) * 100)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-eco-primary h-2 rounded-full"
                          style={{ width: `${(campaign.spent / campaign.budget) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="eco-card p-6">
              <h3 className="font-semibold text-eco-text-primary mb-4">Impact Summary</h3>
              <div className="space-y-4">
                <div className="text-center p-4 bg-eco-primary bg-opacity-5 rounded-eco-md">
                  <div className="text-2xl font-bold text-eco-primary mb-1">3,670</div>
                  <p className="text-sm text-eco-text-secondary">Total Items Recycled</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-eco-md">
                  <div className="text-2xl font-bold text-green-600 mb-1">125.8kg</div>
                  <p className="text-sm text-green-700">CO₂ Emissions Prevented</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-eco-md">
                  <div className="text-2xl font-bold text-blue-600 mb-1">1,250</div>
                  <p className="text-sm text-blue-700">Community Members Engaged</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'campaigns' && (
        <div className="space-y-6">
          <B2BPortalTable variant="campaigns" data={campaigns} />
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {analyticsData.map((item, index) => (
              <div key={index} className="eco-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-eco-text-secondary">{item.metric}</h3>
                  <BarChart3 className="w-4 h-4 text-eco-text-secondary" />
                </div>
                <div className="flex items-end justify-between">
                  <div className="text-2xl font-bold text-eco-text-primary">{item.value}</div>
                  <div className={`flex items-center text-sm ${
                    item.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <TrendingUp className="w-4 h-4 mr-1" />
                    {item.change}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <B2BPortalTable variant="analytics" data={analyticsData} />
        </div>
      )}

      {/* Create Campaign Modal */}
      {showCreateCampaign && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-eco-surface rounded-eco-lg shadow-eco-modal w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-eco-text-primary">Create New Campaign</h2>
                <button 
                  onClick={() => setShowCreateCampaign(false)}
                  className="text-eco-text-secondary hover:text-eco-text-primary"
                >
                  ✕
                </button>
              </div>

              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-eco-text-primary mb-2">
                    Campaign Name
                  </label>
                  <input 
                    type="text" 
                    className="eco-input"
                    placeholder="Enter campaign name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-eco-text-primary mb-2">
                    Description
                  </label>
                  <textarea 
                    className="eco-input h-24"
                    placeholder="Describe your campaign goals and incentives"
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-eco-text-primary mb-2">
                      Start Date
                    </label>
                    <input type="date" className="eco-input" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-eco-text-primary mb-2">
                      End Date
                    </label>
                    <input type="date" className="eco-input" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-eco-text-primary mb-2">
                    Reward Pool (ECOx Tokens)
                  </label>
                  <input 
                    type="number" 
                    className="eco-input"
                    placeholder="5000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-eco-text-primary mb-2">
                    Target Material Types
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Plastic', 'Glass', 'Aluminum', 'Paper', 'Electronics', 'Batteries'].map((material) => (
                      <label key={material} className="flex items-center space-x-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm text-eco-text-primary">{material}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-4 pt-4">
                  <button 
                    type="submit"
                    className="flex-1 eco-button-primary py-3"
                  >
                    Create Campaign
                  </button>
                  <button 
                    type="button"
                    onClick={() => setShowCreateCampaign(false)}
                    className="flex-1 eco-button-secondary py-3"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}