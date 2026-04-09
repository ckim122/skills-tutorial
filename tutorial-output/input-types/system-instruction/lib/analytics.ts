// lib/analytics.ts
export const analytics = {
  track: (eventName: string, properties?: Record<string, any>) => {
    console.log(`[Analytics] ${eventName}`, properties);
    // In production, this would bridge to Segment, PostHog, etc.
  },
};

// Deprecated: use analytics.track directly as per GEMINI.md
export const track = analytics.track;
