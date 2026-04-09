Plan: Create OnboardingSurvey Component

  This plan outlines the creation of a multi-step OnboardingSurvey React component and the necessary utility infrastructure, following the project's engineering standards.

  Objective
  Create a three-step onboarding survey that collects company information, handles data persistence via an API, and tracks completion events using a standardized pattern.

  Key Files & Context
   - lib/analytics.ts: Internal abstraction for event tracking.
   - lib/safe-fetch.ts: Native fetch wrapper implementing the Tuple-based Result pattern.
   - components/OnboardingSurvey.tsx: The main React component.

  Implementation Steps

  1. Utility Setup
   - lib/analytics.ts:
       - Implement analytics.track(eventName: string, properties?: Record<string, any>).
       - For now, this will log to the console to simulate the internal utility.
   - lib/safe-fetch.ts:
       - Implement safeFetch<T>(url: string, options?: RequestInit): Promise<[T | null, Error | null]>.
       - Use the native fetch API.

  2. Component Development (components/OnboardingSurvey.tsx)
   - State Management:
       - step: Tracks the current step (1, 2, or 3).
       - formData: Stores companyName and teamSize.
   - Step 1: Company Name:
       - Text input with Tailwind styling.
       - "Next" button to proceed.
   - Step 2: Team Size:
       - Select dropdown with options: "1-10", "11-50", "50+".
       - "Next" button to proceed.
   - Step 3: Completion:
       - "Complete" button.
       - On click:
           1. Call /api/onboarding using safeFetch.
           2. If successful, call analytics.track('onboarding_completed', formData).
           3. Handle errors using the Result pattern.

  3. Styling
   - Apply Tailwind CSS utility classes for layout, spacing, and buttons.
   - Use lucide-react for any necessary icons (e.g., ChevronRight).

  Verification & Testing
   - Visual Check: Ensure all three steps render correctly and navigation works.
   - Functional Check: Verify the Complete button triggers the API call and analytics event.
   - Pattern Check: Confirm use of safeFetch (Result pattern) and analytics.track.