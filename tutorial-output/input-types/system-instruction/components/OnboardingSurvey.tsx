'use client';

import React, { useState } from 'react';
import { analytics } from '../lib/analytics';
import { safeFetch } from '../lib/http';

type TeamSize = '1-10' | '11-50' | '50+' | '';

export const OnboardingSurvey = () => {
  const [step, setStep] = useState(1);
  const [companyName, setCompanyName] = useState('');
  const [teamSize, setTeamSize] = useState<TeamSize>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleComplete = async () => {
    setIsSubmitting(true);
    setError(null);

    const payload = { companyName, teamSize };
    const [_, err] = await safeFetch('/api/onboarding', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    if (err) {
      setError(err.message);
      setIsSubmitting(false);
      return;
    }

    analytics.track('onboarding_completed', payload);
    setStep(4); // Success state
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-slate-200">
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 mx-1 rounded-full ${
                step >= s ? 'bg-blue-600' : 'bg-slate-100'
              }`}
            />
          ))}
        </div>
        <p className="text-sm text-slate-500 font-medium">Step {step} of 3</p>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg">
          {error}
        </div>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">What is your company name?</h2>
          <input
            type="text"
            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            placeholder="Acme Corp"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
          <button
            onClick={() => setStep(2)}
            disabled={!companyName.trim()}
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">How large is your team?</h2>
          <select
            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all appearance-none bg-white"
            value={teamSize}
            onChange={(e) => setTeamSize(e.target.value as TeamSize)}
          >
            <option value="" disabled>Select team size...</option>
            <option value="1-10">1-10 employees</option>
            <option value="11-50">11-50 employees</option>
            <option value="50+">50+ employees</option>
          </select>
          <div className="flex gap-3">
            <button
              onClick={() => setStep(1)}
              className="flex-1 py-3 border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-colors"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!teamSize}
              className="flex-1 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4 text-center">
          <h2 className="text-xl font-bold text-slate-900">Ready to complete?</h2>
          <p className="text-slate-600">
            We'll set up your workspace for <strong>{companyName}</strong>.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setStep(2)}
              className="flex-1 py-3 border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-colors"
              disabled={isSubmitting}
            >
              Back
            </button>
            <button
              onClick={handleComplete}
              disabled={isSubmitting}
              className="flex-1 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              {isSubmitting ? 'Saving...' : 'Complete'}
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="text-center py-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600 mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Welcome aboard!</h2>
          <p className="text-slate-600">Your onboarding is complete.</p>
        </div>
      )}
    </div>
  );
};
