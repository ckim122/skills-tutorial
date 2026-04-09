// lib/analytics.ts
export const track = (eventName: string, properties?: Record<string, any>) => {
  console.log(`Analytics Event: ${eventName}`, properties);
  // In a real application, you would send this to an analytics service
  // e.g., mixpanel.track(eventName, properties);
  // posthog.capture(eventName, properties);
};
