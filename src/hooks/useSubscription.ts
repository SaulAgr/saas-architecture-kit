import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { PlanTier } from '../types/database';

export function useSubscription() {
  const [planTier, setPlanTier] = useState<PlanTier | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchSubscription = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          if (isMounted) {
            setPlanTier(null);
            setIsLoading(false);
          }
          return;
        }

        const { data, error } = await supabase
          .from('subscriptions')
          .select('plan_tier, status')
          .eq('user_id', user.id)
          .single();

        if (error) {
          console.error('Error fetching subscription:', error);
          if (isMounted) setPlanTier('hobby'); // fallback
        } else if (data && data.status === 'active') {
          if (isMounted) setPlanTier(data.plan_tier);
        } else {
          if (isMounted) setPlanTier('hobby'); // default if no active sub
        }
      } catch (err) {
        console.error('Unexpected error fetching subscription:', err);
        if (isMounted) setPlanTier('hobby');
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchSubscription();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    planTier,
    isLoading,
    isPro: planTier === 'pro' || planTier === 'enterprise',
    isEnterprise: planTier === 'enterprise',
  };
}
