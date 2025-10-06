import React from 'react';
import { Coins } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CreditBadgeProps {
  credits: number;
  variant?: 'header' | 'low';
}

export default function CreditBadge({ credits, variant = 'header' }: CreditBadgeProps) {
  const isLow = credits <= 2;

  if (variant === 'low') {
    return (
      <div className="flex items-center justify-between p-4 bg-warning/10 border border-warning/20 rounded-lg">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-warning/20 rounded-full flex items-center justify-center">
            <Coins className="w-5 h-5 text-warning" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-text">Running Low on Credits</h3>
            <p className="text-xs text-textMuted">You have {credits} credits remaining</p>
          </div>
        </div>
        <Link
          to="/pricing"
          className="px-4 py-2 bg-warning text-black rounded-lg hover:bg-warning/90 transition-colors text-sm font-medium"
        >
          Buy More
        </Link>
      </div>
    );
  }

  return (
    <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
      isLow 
        ? 'bg-warning/10 text-warning border border-warning/20' 
        : 'bg-accent/10 text-accent border border-accent/20'
    }`}>
      <Coins className="w-3 h-3" />
      <span>{credits} credits</span>
    </div>
  );
}