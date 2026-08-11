import Stripe from 'stripe'

// Note: In a real Vite + React app, you'd typically handle Stripe through a backend API
// For now, this is set up for when you add a backend server or serverless functions
const stripeSecretKey = import.meta.env.VITE_STRIPE_SECRET_KEY as string || process.env.STRIPE_SECRET_KEY as string

export const stripe = stripeSecretKey ? new Stripe(stripeSecretKey, {
  apiVersion: '2026-07-29.dahlia',
  typescript: true,
}) : null

export const getStripeClient = () => {
  if (!stripe) {
    throw new Error('Stripe is not configured. Please set STRIPE_SECRET_KEY environment variable.')
  }
  return stripe
}
