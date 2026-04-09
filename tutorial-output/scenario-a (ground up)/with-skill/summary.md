Summary of Changes:
   - lib/analytics.ts: Created an internal abstraction for event tracking.
   - lib/safe-fetch.ts: Implemented a native fetch wrapper using the Tuple-based Result pattern.
   - components/OnboardingSurvey.tsx: Built a multi-step survey with:
     1. Company Name (Text input).
     2. Team Size (Dropdown with 1-10, 11-50, 50+).
     3. Completion Logic: Saves to /api/onboarding and tracks the onboarding_completed event.
   - Styling: Applied Tailwind CSS utility classes and Lucide-React icons for a polished, interactive UI.
   