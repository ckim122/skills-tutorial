Here is the summary of the changes made:

   * plan.md: Created a planning document outlining the refactoring and component development steps.
   * lib/analytics.ts: Updated to export an analytics object containing the track method, aligning with the analytics.track(eventName, properties) architectural standard.
   * lib/http.ts: Created a new file implementing the safeFetch wrapper around the native fetch API, enforcing the required tuple-based Result Pattern ([data, error]).
   * components/OnboardingSurvey.tsx: 
       * Implemented the 3-step flow (Company Name, Team Size dropdown, and Complete confirmation).
       * Replaced all inline styles with Tailwind CSS utility classes.
       * Integrated safeFetch for the /api/onboarding POST request.
       * Integrated analytics.track('onboarding_completed', payload) upon successful completion.