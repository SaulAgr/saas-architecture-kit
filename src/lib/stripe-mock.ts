import { supabase } from './supabase';
import type { PlanTier } from '../types/database';

export const simulateCheckout = async (planId: string, userId: string): Promise<{ success: boolean; error?: string }> => {
  // Simulate network delay of 2 seconds
  await new Promise(resolve => setTimeout(resolve, 2000));

  try {
    // Update the subscription in Supabase using the exact schema
    const { error } = await supabase
      .from('subscriptions')
      .update({ plan_tier: planId as PlanTier, status: 'active' })
      .eq('user_id', userId);

    if (error) throw error;

    return { success: true };
  } catch (error: any) {
    console.error('Checkout simulation failed:', error);
    return { success: false, error: error.message || 'Payment simulation failed' };
  }
};
