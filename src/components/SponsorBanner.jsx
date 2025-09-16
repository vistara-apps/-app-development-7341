import React from 'react';
import { Star, Gift } from 'lucide-react';

export function SponsorBanner({ 
  variant = 'default', 
  sponsor, 
  campaign, 
  reward, 
  description 
}) {
  const isFeatured = variant === 'featured';

  return (
    <div className={`eco-card p-6 ${isFeatured ? 'ring-2 ring-eco-accent bg-gradient-to-r from-eco-accent/5 to-eco-primary/5' : ''}`}>
      {isFeatured && (
        <div className="flex items-center space-x-1 mb-2">
          <Star className="w-4 h-4 text-yellow-500 fill-current" />
          <span className="text-sm font-medium text-eco-accent">Featured Campaign</span>
        </div>
      )}
      
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 w-12 h-12 bg-eco-primary bg-opacity-10 rounded-eco-md flex items-center justify-center">
          <Gift className="w-6 h-6 text-eco-primary" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-eco-text-primary mb-1">
            {campaign}
          </h3>
          <p className="text-sm text-eco-text-secondary mb-2">
            by {sponsor}
          </p>
          <p className="text-sm text-eco-text-primary mb-3">
            {description}
          </p>
          
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-eco-primary bg-opacity-10 text-eco-primary">
              {reward}
            </span>
            <button className="text-sm text-eco-primary font-medium hover:underline">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}