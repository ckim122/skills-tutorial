# Plan: Onboarding Survey Enhancements

Add a new 'Expected Launch Date' step, a summary view on the final step, and robust error handling for the onboarding API call.

## Research & Analysis
- **Analyze `components/OnboardingSurvey.tsx`**: Understand the current state management, step progression logic, and UI structure.
- **Analyze `lib/analytics.ts`**: (If applicable) Check if analytics need to be tracked for the new step or errors.
- **Identify API Hookup**: Locate where `/api/onboarding` is called and how failures are currently handled.

## Strategy
1. **Define New Step**: Add 'Expected Launch Date' (step 4) to the survey flow.
2. **Update State Management**: Add a field for `expectedLaunchDate` in the survey data state.
3. **Implement Summary View**: Before the final 'Complete' action, display a read-only summary of all collected data.
4. **Enhance Error Handling**: Add a state for API errors and display an inline message if the submission fails.

## Execution Plan
### Phase 1: Preparation
- [ ] Read `components/OnboardingSurvey.tsx` to map existing steps and state.

### Phase 2: Implementation
- [ ] Update state interface/type to include `expectedLaunchDate`.
- [ ] Inject the 'Expected Launch Date' step logic between 'Team Size' and 'Complete'.
- [ ] Create a `SummaryView` sub-component or logic to render the collected data on the final step.
- [ ] Update the submission handler to catch errors from `/api/onboarding` and set an error state.
- [ ] Add the inline error UI.

### Phase 3: Validation
- [ ] Verify step progression (Team Size -> Launch Date -> Summary -> Complete).
- [ ] Verify data persistence across steps.
- [ ] Simulate API failure to verify the inline error message.
- [ ] Verify the summary correctly displays all fields.
