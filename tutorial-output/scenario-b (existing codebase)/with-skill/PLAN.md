# Plan: Enhance Onboarding Survey

This plan outlines the changes to `components/OnboardingSurvey.tsx` to include a new step, a data summary, and improved error handling.

## Proposed Changes

### 1. Add 'Expected Launch Date' Step
- Insert a new step (Step 3) between 'Team Size' and the final 'Complete' step.
- Add a new state variable `launchDate` to track the input.
- Update the total step count in the header to 4.

### 2. Add Data Summary to Final Step
- Update the final step (Step 4) to display a summary of:
    - Company Name
    - Team Size
    - Expected Launch Date
- Place the 'Complete' button below this summary.

### 3. Implement Robust Error Handling
- Refactor the `handleComplete` function to use a Tuple-based Result pattern as per **Team Engineering Standards**.
- Ensure any failure in the `/api/onboarding` call displays an inline error message in red text.

### 4. Code Standards Alignment
- Refactor styling to use **Tailwind CSS** utility classes, replacing existing inline styles to comply with team standards.
- Use the internal `analytics.track` utility for event logging.

## Verification Plan

### Automated Tests
- Create `components/__tests__/OnboardingSurvey.test.tsx` (if testing framework is available) to verify:
    - Navigation between all 4 steps.
    - Data persistence across steps.
    - Visibility of the summary on the final step.
    - Error message display on API failure.

### Manual Verification
- Navigate through the survey to ensure 'Expected Launch Date' is captured.
- Verify the summary step displays the correct information.
- Trigger a mock API failure (e.g., by changing the endpoint) to verify the inline error message appears.
- Confirm analytics events are logged correctly in the console.
