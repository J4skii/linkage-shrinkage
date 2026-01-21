
import { createClient } from '@supabase/supabase-js';

// Using the provided Supabase credentials
const SUPABASE_URL = 'https://dkkjjjseptrxueskwier.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_kbSi7u0DKKWgAdLUkUFZZA_Mwu9axHJ';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const API_BASE = 'https://your-backend-on-railway.app/api';

export const api = {
  // Profile Fetching
  async getProfile(username: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*, links(*)')
      .eq('username', username)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Analytics Tracking
  async trackClick(linkId: string, profileId: string) {
    try {
      await supabase.from('link_analytics').insert({
        link_id: linkId,
        profile_id: profileId,
        visitor_info: {
          userAgent: navigator.userAgent,
          platform: navigator.platform,
          language: navigator.language
        }
      });
    } catch (e) {
      console.error('Analytics tracking failed', e);
    }
  },

  // Payments
  async createStripeCheckout(payload: { amount: number, title: string }) {
    try {
      const res = await fetch(`${API_BASE}/payments/create-checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          successUrl: window.location.href,
          cancelUrl: window.location.href,
        }),
      });
      return res.json();
    } catch (e) {
      console.error('Stripe checkout failed', e);
      return { error: 'Service temporarily unavailable' };
    }
  },

  // Newsletter
  async subscribeToNewsletter(email: string) {
    const res = await fetch(`${API_BASE}/email/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    return res.json();
  },

  // Secure Storage
  async getSecureDownload(path: string) {
    const res = await fetch(`${API_BASE}/files/download/${encodeURIComponent(path)}`);
    return res.json();
  }
};
