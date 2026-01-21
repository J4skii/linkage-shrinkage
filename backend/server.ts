
import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import Stripe from 'stripe';
import { Resend } from 'resend';

const app = express();
app.use(cors());
app.use(express.json());

// INITIALIZE SERVICES
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_KEY!);
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2023-10-16' as any });
const resend = new Resend(process.env.RESEND_API_KEY);

// 1. STRIPE CHECKOUT (Payment Card)
app.post('/api/payments/create-checkout', async (req, res) => {
  const { amount, currency, title, successUrl, cancelUrl } = req.body;
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: currency || 'usd',
          product_data: { name: title },
          unit_amount: amount * 100, // cents
        },
        quantity: 1,
      }],
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
    });
    res.json({ url: session.url });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 2. EMAIL SUBSCRIPTION (Resend Integration)
app.post('/api/email/subscribe', async (req, res) => {
  const { email, listId } = req.body;
  try {
    await resend.emails.send({
      from: 'Linkage-Shrinkage <onboarding@resend.dev>',
      to: email,
      subject: 'Welcome to the inner circle!',
      html: '<p>You have successfully joined the mailing list via Linkage-Shrinkage!</p>',
    });
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 3. SECURE FILE DOWNLOAD (Supabase Storage Signed URL)
app.get('/api/files/download/:path', async (req, res) => {
  const { path } = req.params;
  try {
    const { data, error } = await supabase.storage
      .from('downloads')
      .createSignedUrl(path, 3600); // 1 hour expiry
    if (error) throw error;
    res.json({ url: data.signedUrl });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Linkage Backend running on port ${PORT}`));
