Plan: Onboarding Survey Enhancement

  Enhance the OnboardingSurvey.tsx component to include a new "Expected Launch Date" step and a summary screen, while refactoring the entire component to adhere to the newly defined Team Engineering Standards.

  1. Research & Context
   - Current State: OnboardingSurvey.tsx uses inline styles, try/catch for error handling, and a named track import.
   - New Requirements:
       - Add a date input step for "Expected Launch Date" between Team Size and Complete.
       - Show a summary of all data on the final step.
       - Handle /api/onboarding failures with inline error messages.
   - Constraints (Engineering Standards):
       - Use Tailwind CSS (no inline styles).
       - Use Result Pattern ([data, error]) for async calls.
       - Use analytics.track pattern.

  2. Implementation Strategy

  Step 1: Component State & Structure
   - Add launchDate to state.
   - Update the total step count from 3 to 4.
   - Create a safeFetch helper within the file (or as a utility) to implement the Result pattern for the API call.

  Step 2: UI Refactoring (Tailwind)
   - Map all existing inline styles (padding, borders, colors) to their equivalent Tailwind utility classes (e.g., padding: '20px' -> p-5).
   - Ensure the layout remains centered and responsive.

  Step 3: Implement New Steps
   - Step 3: Insert the Expected Launch Date input field.
   - Step 4: Insert the Summary view displaying companyName, teamSize, and launchDate.

  Step 4: Logic Refactoring (Result Pattern & Analytics)
   - Replace handleComplete's try/catch logic with the [res, err] tuple approach.
   - Update tracking to use the standard analytics.track call for both success (onboarding_completed) and failure (onboarding_failed).

  3. Validation Plan
   - UI Check: Verify Tailwind classes provide identical or improved visual consistency.
   - Flow Check: Step through 1 -> 2 -> 3 -> 4 to ensure state persists and the summary is accurate.
   - Error Check: Simulate an API failure to ensure the error message displays inline and the failure event is tracked via analytics.
   - Standards Check: Confirm no axios, try/catch, or inline styles remain in the final code.


