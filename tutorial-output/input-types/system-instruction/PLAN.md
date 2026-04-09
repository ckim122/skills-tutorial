# Implementation Plan: Onboarding Survey Component

## 1. Prerequisites & Refactoring
- **Standardize Analytics:** Update `lib/analytics.ts` to export the `analytics` object with a `track` method as required by `GEMINI.md`.
- **Implement `safeFetch`:** Create `lib/http.ts` to provide the `safeFetch` utility, ensuring all network calls follow the Result Pattern (`[data, error]`).

## 2. Component Development (`components/OnboardingSurvey.tsx`)
- **State Management:** Use React `useState` to track the current step (1-3) and form data (`companyName`, `teamSize`).
- **Step 1 (Company Name):** 
    - Text input with validation (required).
    - Next button.
- **Step 2 (Team Size):** 
    - Dropdown with options: `1-10`, `11-50`, `50+`.
    - Next button.
- **Step 3 (Complete):** 
    - Summary/Confirmation message.
    - Complete button that triggers the API call.
- **Styling:** Re-implement the UI using Tailwind CSS utility classes (removing all inline styles).
- **Network & Analytics:**
    - Use `safeFetch` for the `POST` request to `/api/onboarding`.
    - Handle errors using the Result Pattern.
    - Call `analytics.track('onboarding_completed', data)` upon successful submission.

## 3. Verification
- Verify TypeScript types.
- Ensure Tailwind classes match the design system (Next.js defaults).
- Confirm Result Pattern is applied correctly to the fetch call.
