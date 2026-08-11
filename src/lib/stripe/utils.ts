export const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price / 100)
}

export const getPriceId = (tier: 'starter' | 'pro' | 'enterprise') => {
  const priceIds: Record<string, string> = {
    starter: import.meta.env.VITE_STRIPE_STARTER_PRICE_ID || '',
    pro: import.meta.env.VITE_STRIPE_PRO_PRICE_ID || '',
    enterprise: import.meta.env.VITE_STRIPE_ENTERPRISE_PRICE_ID || '',
  }
  return priceIds[tier]
}
