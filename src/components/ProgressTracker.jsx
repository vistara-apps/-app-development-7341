import React from 'react';

export function ProgressTracker({ 
  variant = 'circular', 
  title, 
  current, 
  target, 
  label 
}) {
  const percentage = Math.min((current / target) * 100, 100);

  if (variant === 'circular') {
    const circumference = 2 * Math.PI * 45;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="eco-card p-6 text-center">
        <h3 className="font-semibold text-eco-text-primary mb-4">{title}</h3>
        <div className="relative w-32 h-32 mx-auto mb-4">
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-gray-200"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              className="text-eco-primary transition-all duration-500"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-eco-text-primary">{current}</div>
              <div className="text-sm text-eco-text-secondary">of {target}</div>
            </div>
          </div>
        </div>
        <p className="text-sm text-eco-text-secondary">{label}</p>
      </div>
    );
  }

  return (
    <div className="eco-card p-6">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-eco-text-primary">{title}</h3>
        <span className="text-sm text-eco-text-secondary">
          {current}/{target} {label}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div 
          className="bg-eco-primary h-3 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <p className="text-sm text-eco-text-secondary mt-2">
        {Math.round(percentage)}% complete
      </p>
    </div>
  );
}