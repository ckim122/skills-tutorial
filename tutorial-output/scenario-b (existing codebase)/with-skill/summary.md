Here is a summary of the changes made to the OnboardingSurvey component:

   * New Step Added: Inserted an "Expected Launch Date" date input as Step 3, expanding the survey to 4 steps total.
   * Data Summary View: Updated the final step to display a formatted summary of the user's inputs (Company Name, Team Size, and Launch Date) before they click "Complete".
   * Improved Error Handling: Refactored the API call to strictly follow the team's Tuple-based "Result" pattern ([data, error]). If the /api/onboarding call fails, an inline red error banner is now displayed to the user.
   * Tailwind CSS Refactor: Replaced all legacy inline styles with Tailwind CSS utility classes to align with the team's styling standards.
   * UX Improvements: Added "Back" buttons to steps 2, 3, and 4 to allow users to easily review and change their previous answers.
   * Plan Generated: Created the requested plan.md file outlining the strategy and verification steps.
