import React from 'react';
import { 
  Eye, 
  Edit, 
  Pause, 
  Play,
  TrendingUp,
  Calendar,
  Users,
  Coins
} from 'lucide-react';

export function B2BPortalTable({ variant = 'campaigns', data }) {
  if (variant === 'campaigns') {
    return (
      <div className="eco-card p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-eco-text-primary">Campaign Management</h3>
          <button className="text-eco-primary text-sm hover:underline">Export Data</button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-eco-text-secondary">Campaign</th>
                <th className="text-left py-3 px-4 font-medium text-eco-text-secondary">Status</th>
                <th className="text-left py-3 px-4 font-medium text-eco-text-secondary">Duration</th>
                <th className="text-left py-3 px-4 font-medium text-eco-text-secondary">Budget</th>
                <th className="text-left py-3 px-4 font-medium text-eco-text-secondary">Participants</th>
                <th className="text-left py-3 px-4 font-medium text-eco-text-secondary">Items</th>
                <th className="text-left py-3 px-4 font-medium text-eco-text-secondary">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((campaign) => (
                <tr key={campaign.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-medium text-eco-text-primary">{campaign.name}</p>
                      <p className="text-sm text-eco-text-secondary">ID: {campaign.id}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      campaign.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : campaign.status === 'Completed'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-1 text-sm text-eco-text-secondary">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-medium text-eco-text-primary">${campaign.spent.toLocaleString()}</p>
                      <p className="text-sm text-eco-text-secondary">of ${campaign.budget.toLocaleString()}</p>
                      <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
                        <div 
                          className="bg-eco-primary h-1 rounded-full"
                          style={{ width: `${(campaign.spent / campaign.budget) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4 text-eco-text-secondary" />
                      <span className="font-medium text-eco-text-primary">{campaign.participants.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <span className="font-medium text-eco-text-primary">{campaign.itemsRecycled.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-eco-text-secondary hover:text-eco-primary">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-eco-text-secondary hover:text-eco-primary">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-eco-text-secondary hover:text-eco-primary">
                        {campaign.status === 'Active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (variant === 'analytics') {
    return (
      <div className="eco-card p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-eco-text-primary">Detailed Analytics</h3>
          <div className="flex space-x-2">
            <select className="text-sm border border-gray-300 rounded-eco-md px-3 py-1">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
            <button className="text-eco-primary text-sm hover:underline">Export Report</button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-eco-md p-4">
              <h4 className="font-medium text-eco-text-primary mb-3">User Engagement</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-eco-text-secondary">Daily Active Users</span>
                  <span className="font-medium text-eco-text-primary">125</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-eco-text-secondary">Weekly Active Users</span>
                  <span className="font-medium text-eco-text-primary">485</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-eco-text-secondary">Monthly Active Users</span>
                  <span className="font-medium text-eco-text-primary">1,250</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-eco-text-secondary">Retention Rate</span>
                  <span className="font-medium text-green-600">78%</span>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-eco-md p-4">
              <h4 className="font-medium text-eco-text-primary mb-3">Impact Metrics</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-eco-text-secondary">CO₂ Prevented (kg)</span>
                  <span className="font-medium text-green-600">125.8</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-eco-text-secondary">Waste Diverted (kg)</span>
                  <span className="font-medium text-eco-text-primary">450.2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-eco-text-secondary">Trees Equivalent</span>
                  <span className="font-medium text-green-600">55</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-eco-text-secondary">Water Saved (L)</span>
                  <span className="font-medium text-blue-600">2,340</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-gray-200 rounded-eco-md p-4">
            <h4 className="font-medium text-eco-text-primary mb-3">Material Breakdown</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { material: 'Plastic', count: 1450, percentage: 45 },
                { material: 'Glass', count: 680, percentage: 21 },
                { material: 'Aluminum', count: 520, percentage: 16 },
                { material: 'Paper', count: 380, percentage: 12 },
                { material: 'Electronics', count: 120, percentage: 4 },
                { material: 'Other', count: 70, percentage: 2 }
              ].map((item) => (
                <div key={item.material} className="text-center">
                  <div className="text-lg font-bold text-eco-text-primary">{item.count}</div>
                  <div className="text-sm text-eco-text-secondary">{item.material}</div>
                  <div className="text-xs text-eco-text-secondary">{item.percentage}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}