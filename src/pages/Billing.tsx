import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Check, Zap, Shield, Crown, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { simulateCheckout } from '../lib/stripe-mock';

const Billing: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [currentPlan, setCurrentPlan] = useState<string>('hobby');
  const [isLoadingPlan, setIsLoadingPlan] = useState<string | null>(null);
  const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const fetchSubscription = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
        const { data } = await supabase
          .from('subscriptions')
          .select('*')
          .eq('user_id', user.id)
          .single();
        
        if (data && data.status === 'active') {
          setCurrentPlan(data.plan_tier || 'hobby');
        }
      }
    };
    fetchSubscription();
  }, []);

  const handleUpgrade = async (planId: string) => {
    if (!userId) {
      setMessage({ type: 'error', text: 'User not authenticated' });
      return;
    }

    setIsLoadingPlan(planId);
    setMessage(null);

    const result = await simulateCheckout(planId, userId);

    setIsLoadingPlan(null);
    if (result.success) {
      setCurrentPlan(planId);
      setMessage({ type: 'success', text: `Successfully upgraded to ${planId.toUpperCase()} plan!` });
      setTimeout(() => setMessage(null), 5000);
    } else {
      setMessage({ type: 'error', text: result.error || 'Upgrade failed' });
    }
  };

  const plans = [
    {
      id: 'hobby',
      name: 'Hobby',
      icon: Zap,
      priceMonthly: 0,
      priceAnnual: 0,
      description: 'Perfect for side projects and learning.',
      features: ['1 Project', 'Community Support', 'Basic Analytics', '1GB Storage'],
      isPopular: false,
    },
    {
      id: 'pro',
      name: 'Pro',
      icon: Shield,
      priceMonthly: 29,
      priceAnnual: 24,
      description: 'For professional developers and small teams.',
      features: ['Unlimited Projects', 'Priority Support', 'Advanced Analytics', '50GB Storage', 'Custom Domains'],
      isPopular: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      icon: Crown,
      priceMonthly: 99,
      priceAnnual: 89,
      description: 'For large scale applications and orgs.',
      features: ['Everything in Pro', '24/7 Phone Support', 'Custom SLA', 'Unlimited Storage', 'Dedicated Manager'],
      isPopular: false,
    },
  ];

  return (
    <DashboardLayout title="Billing & Subscription">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight mb-2">Manage your plan</h2>
          <p className="text-white/60">View your current subscription and update your billing details.</p>
        </div>
        
        {/* Toggle Container */}
        <div className="flex items-center gap-3 bg-white/5 p-1 rounded-full border border-white/10 self-start">
          <button
            onClick={() => setIsAnnual(false)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              !isAnnual ? 'bg-white text-black' : 'text-white/60 hover:text-white'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setIsAnnual(true)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
              isAnnual ? 'bg-white text-black' : 'text-white/60 hover:text-white'
            }`}
          >
            Annually <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full uppercase tracking-wider">Save 20%</span>
          </button>
        </div>
      </div>

      {message && (
        <div className={`mb-6 flex items-center gap-2 text-sm p-4 rounded-xl border ${
          message.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
        }`}>
          {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          {message.text}
        </div>
      )}

      {/* Current Plan Banner */}
      <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-white/60 text-sm mb-1">Current Plan</p>
          <div className="flex items-center gap-3">
            <span className="text-xl font-semibold capitalize">{currentPlan}</span>
            <span className="bg-white/10 text-white text-xs px-2 py-1 rounded-md font-medium">
              {currentPlan === 'hobby' ? 'Free' : isAnnual ? 'Annual' : 'Monthly'}
            </span>
          </div>
        </div>
        <button className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg text-sm font-medium transition-colors">
          Manage Payment Method
        </button>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const isCurrentPlan = currentPlan === plan.id;
          const isProcessing = isLoadingPlan === plan.id;

          return (
            <div 
              key={plan.id} 
              className={`relative p-8 rounded-3xl border flex flex-col ${
                plan.isPopular 
                  ? 'border-white/30 bg-white/5 shadow-2xl shadow-white/5' 
                  : 'border-white/10 bg-black'
              } ${isCurrentPlan ? 'ring-2 ring-white/20' : ''}`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-white text-black text-xs font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}
              
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-xl ${plan.isPopular ? 'bg-white text-black' : 'bg-white/10 text-white'}`}>
                  <plan.icon size={20} />
                </div>
                <h3 className="text-xl font-medium">{plan.name}</h3>
              </div>
              
              <div className="mb-4">
                <span className="text-4xl font-bold">
                  ${isAnnual ? plan.priceAnnual : plan.priceMonthly}
                </span>
                <span className="text-white/50 ml-1">/mo</span>
              </div>
              
              <p className="text-white/60 text-sm mb-8">{plan.description}</p>
              
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-white/80">
                    <Check size={16} className={`mt-0.5 shrink-0 ${plan.isPopular ? 'text-white' : 'text-white/40'}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={() => !isCurrentPlan && handleUpgrade(plan.id)}
                disabled={isCurrentPlan || isProcessing}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all ${
                  isCurrentPlan
                    ? 'bg-white/10 text-white/50 cursor-default'
                    : plan.isPopular
                      ? 'bg-white text-black hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed'
                      : 'border border-white/20 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed'
                }`}
              >
                {isProcessing && <Loader2 size={16} className="animate-spin" />}
                {isCurrentPlan 
                  ? 'Current Plan' 
                  : isProcessing 
                    ? 'Processing...' 
                    : `Upgrade to ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>
      
      {/* FAQ / Trust Signals */}
      <div className="mt-20 pt-10 border-t border-white/10 text-center">
        <h3 className="text-lg font-medium mb-2">Secure payments powered by Stripe</h3>
        <p className="text-white/50 text-sm max-w-lg mx-auto">
          All payments are processed securely. You can cancel your subscription or update your payment details at any time from this portal.
        </p>
      </div>
    </DashboardLayout>
  );
};

export default Billing;
