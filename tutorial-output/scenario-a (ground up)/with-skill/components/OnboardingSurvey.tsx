'use client';

import React, { useState } from 'react';
import { analytics } from '../lib/analytics';
import { safeFetch } from '../lib/safe-fetch';
import { CheckCircle, ChevronRight, Loader2 } from 'lucide-react';

type FormData = {
  companyName: string;
  teamSize: string;
};

export default function OnboardingSurvey() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    companyName: '',
    teamSize: '1-10',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleComplete = async () => {
    setIsSubmitting(true);
    setError(null);

    const [data, err] = await safeFetch('/api/onboarding', {
      method: 'POST',
      body: JSON.stringify(formData),
    });

    setIsSubmitting(false);

    if (err) {
      setError('Failed to save onboarding data. Please try again.');
      analytics.track('onboarding_failed', { ...formData, error: err.message });
      return;
    }

    analytics.track('onboarding_completed', formData);
    setIsCompleted(true);
  };

  if (isCompleted) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white rounded-lg shadow-sm border border-slate-200 text-center">
        <CheckCircle className="w-12 h-12 text-green-500 mb-4" />
        <h2 className="text-2xl font-bold text-slate-900">Welcome Aboard!</h2>
        <p className="text-slate-600 mt-2">Your onboarding is complete.</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-8 bg-white rounded-xl shadow-lg border border-slate-100">
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 mx-1 rounded-full transition-colors ${
                s <= step ? 'bg-indigo-600' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
        <p className="text-sm font-medium text-slate-500">Step {step} of 3</p>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">What is your company name?</h2>
          <input
            type="text"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            placeholder="e.g. Acme Corp"
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
          />
          <button
            onClick={handleNext}
            disabled={!formData.companyName}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">How large is your team?</h2>
          <select
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white"
            value={formData.teamSize}
            onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
          >
            <option value="1-10">1-10</option>
            <option value="11-50">11-50</option>
            <option value="50+">50+</option>
          </select>
          <button
            onClick={handleNext}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4 text-center">
          <h2 className="text-xl font-bold text-slate-900">All set!</h2>
          <p className="text-slate-600">Ready to complete your onboarding?</p>
          
          {error && <p className="text-red-500 text-sm">{error}</p>}
          
          <button
            onClick={handleComplete}
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 transition-colors"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Completing...
              </>
            ) : (
              'Complete'
            )}
          </button>
        </div>
      )}
    </div>
  );
}
