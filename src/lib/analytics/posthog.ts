import posthog from 'posthog-js'

const posthogKey = import.meta.env.VITE_POSTHOG_KEY as string
const posthogHost = import.meta.env.VITE_POSTHOG_HOST as string || 'https://app.posthog.com'

export const initPostHog = () => {
  if (typeof window !== 'undefined' && posthogKey) {
    posthog.init(posthogKey, {
      api_host: posthogHost,
      capture_pageview: true,
      capture_pageleave: true,
      persistence: 'localStorage',
    })
  }
}

export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  if (typeof window !== 'undefined') {
    posthog.capture(eventName, properties)
  }
}

export const identifyUser = (userId: string, properties?: Record<string, any>) => {
  if (typeof window !== 'undefined') {
    posthog.identify(userId, properties)
  }
}

export const resetUser = () => {
  if (typeof window !== 'undefined') {
    posthog.reset()
  }
}

export default posthog
