import React, { useState } from 'react';
import { Check, Sparkles, Zap, Crown } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';

export default function PricingPage() {
  const { user, updateCredits } = useUser();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState<string | null>(null);

  const pricingPlans = [
    {
      id: 'pay-as-go',
      name: 'Pay As You Go',
      price: '$0.50',
      unit: 'per video',
      description: 'Perfect for occasional use',
      icon: Sparkles,
      color: 'from-blue-500 to-cyan-500',
      credits: 1,
      amount: 0.50,
      features: [
        'High-quality transcription',
        'All repurposing formats',
        'Search & archive access',
        'No commitment'
      ]
    },
    {
      id: 'bundle-20',
      name: '20-Video Bundle',
      price: '$5',
      unit: '20 videos',
      description: 'Great value for regular users',
      icon: Zap,
      color: 'from-primary to-accent',
      credits: 20,
      amount: 5.00,
      popular: true,
      savings: '$5 savings',
      features: [
        'Everything in Pay As You Go',
        '75% off per video ($0.25 each)',
        'Priority processing',
        'Email support'
      ]
    },
    {
      id: 'bundle-100',
      name: '100-Video Bundle',
      price: '$15',
      unit: '100 videos',
      description: 'Best for power users and creators',
      icon: Crown,
      color: 'from-purple-500 to-pink-500',
      credits: 100,
      amount: 15.00,
      savings: '$35 savings',
      features: [
        'Everything in 20-Video Bundle',
        '85% off per video ($0.15 each)',
        'Bulk upload (coming soon)',
        'API access (coming soon)',
        'Priority support'
      ]
    }
  ];

  const handlePurchase = async (planId: string, credits: number, amount: number) => {
    if (!user) {
      navigate('/');
      return;
    }

    setIsProcessing(planId);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // In a real app, this would integrate with Stripe
    updateCredits(credits);
    setIsProcessing(null);

    // Show success message (in a real app, this would be a toast)
    alert(`Successfully added ${credits} credits to your account!`);
  };

  return (
    <div className="min-h-screen bg-bg py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-text mb-6">
            Simple, transparent pricing
          </h1>
          <p className="text-xl text-textMuted max-w-3xl mx-auto">
            Pay only for what you use. No hidden fees, no subscriptions. 
            Start with free credits and scale as needed.
          </p>
        </div>

        {/* Current Credits */}
        {user && (
          <div className="max-w-md mx-auto mb-12 p-6 bg-surface rounded-xl border border-border text-center">
            <h3 className="text-lg font-semibold text-text mb-2">Your Current Credits</h3>
            <div className="text-3xl font-bold text-primary mb-2">{user.creditsRemaining}</div>
            <p className="text-textMuted text-sm">
              {user.creditsRemaining === 1 ? 'credit remaining' : 'credits remaining'}
            </p>
          </div>
        )}

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {pricingPlans.map((plan) => {
            const Icon = plan.icon;
            const isProcessing = isProcessing === plan.id;
            
            return (
              <div
                key={plan.id}
                className={`relative bg-surface rounded-xl border transition-all duration-300 hover:shadow-card ${
                  plan.popular 
                    ? 'border-primary shadow-card scale-105' 
                    : 'border-border hover:border-primary/30'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="px-4 py-1 bg-primary text-white rounded-full text-sm font-medium">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="p-8">
                  <div className="text-center mb-6">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${plan.color} flex items-center justify-center mx-auto mb-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-text mb-2">{plan.name}</h3>
                    <p className="text-textMuted text-sm mb-4">{plan.description}</p>
                    
                    <div className="mb-2">
                      <span className="text-3xl font-bold text-text">{plan.price}</span>
                      <span className="text-textMuted ml-1">/ {plan.unit}</span>
                    </div>
                    
                    {plan.savings && (
                      <div className="text-success text-sm font-medium">{plan.savings}</div>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                        <span className="text-textMuted text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handlePurchase(plan.id, plan.credits, plan.amount)}
                    disabled={isProcessing}
                    className={`w-full py-3 rounded-lg font-medium transition-all ${
                      plan.popular
                        ? 'bg-primary text-white hover:bg-primaryHover'
                        : 'bg-surfaceHover text-text hover:bg-primary hover:text-white'
                    } disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2`}
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Processing...</span>
                      </>
                    ) : (
                      <span>
                        {plan.id === 'pay-as-go' ? 'Buy Now' : `Buy ${plan.credits} Credits`}
                      </span>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-text text-center mb-8">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            <div className="bg-surface rounded-lg border border-border p-6">
              <h3 className="font-semibold text-text mb-2">How does the credit system work?</h3>
              <p className="text-textMuted">
                Each video you transcribe costs 1 credit. Credits never expire and can be used at any time. 
                Longer videos and premium features may cost additional credits in the future.
              </p>
            </div>

            <div className="bg-surface rounded-lg border border-border p-6">
              <h3 className="font-semibold text-text mb-2">What platforms are supported?</h3>
              <p className="text-textMuted">
                Currently, we support YouTube, TikTok, and Instagram videos. We're working on adding 
                support for more platforms including Vimeo, Twitter videos, and direct file uploads.
              </p>
            </div>

            <div className="bg-surface rounded-lg border border-border p-6">
              <h3 className="font-semibold text-text mb-2">How accurate are the transcripts?</h3>
              <p className="text-textMuted">
                Our AI transcription achieves 95%+ accuracy for clear English audio. Accuracy may vary 
                based on audio quality, accents, and background noise. We support 50+ languages.
              </p>
            </div>

            <div className="bg-surface rounded-lg border border-border p-6">
              <h3 className="font-semibold text-text mb-2">Can I get a refund?</h3>
              <p className="text-textMuted">
                We offer refunds for unused credits within 30 days of purchase. If you're not satisfied 
                with a transcript, contact our support team and we'll make it right.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}