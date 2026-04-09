// components/OnboardingSurvey.tsx
import React, { useState } from 'react';
import { track } from '../lib/analytics';

const OnboardingSurvey: React.FC = () => {
  const [step, setStep] = useState(1);
  const [companyName, setCompanyName] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [launchDate, setLaunchDate] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNext = () => {
    setError(null);
    setStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setError(null);
    setStep((prevStep) => prevStep - 1);
  };

  const handleComplete = async () => {
    setIsLoading(true);
    setError(null);

    // Using the Result Pattern (Standard #3)
    const performOnboarding = async (): Promise<[any, Error | null]> => {
      try {
        const response = await fetch('/api/onboarding', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ companyName, teamSize, launchDate }),
        });

        if (!response.ok) {
          return [null, new Error('Failed to save onboarding data.')];
        }

        const data = await response.json();
        return [data, null];
      } catch (err: any) {
        return [null, err];
      }
    };

    const [data, err] = await performOnboarding();

    if (err) {
      console.error('Onboarding error:', err);
      setError(err.message || 'An unexpected error occurred.');
      setIsLoading(false);
      return;
    }

    // Standard #2: Analytics
    track('onboarding_completed', { companyName, teamSize, launchDate });

    alert('Onboarding survey completed successfully!');
    setIsLoading(false);
  };

  return (
    <div className="p-5 max-w-md mx-auto border border-gray-200 rounded-lg shadow-sm bg-white">
      <h2 className="text-center text-xl font-bold mb-5">Onboarding Survey - Step {step} of 4</h2>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4" role="alert">
          <p className="font-bold">Error</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <div>
            <label htmlFor="companyName" className="block mb-2 font-semibold">Company Name:</label>
            <input
              type="text"
              id="companyName"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Enter your company name"
            />
          </div>
          <button
            onClick={handleNext}
            disabled={!companyName.trim()}
            className="w-full py-2 px-4 bg-blue-600 text-white rounded font-medium hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
          >
            Next
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div>
            <label htmlFor="teamSize" className="block mb-2 font-semibold">Team Size:</label>
            <select
              id="teamSize"
              value={teamSize}
              onChange={(e) => setTeamSize(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">Select an option</option>
              <option value="1-10">1-10</option>
              <option value="11-50">11-50</option>
              <option value="50+">50+</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleBack}
              className="w-1/3 py-2 px-4 bg-gray-200 text-gray-800 rounded font-medium hover:bg-gray-300 transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleNext}
              disabled={!teamSize}
              className="w-2/3 py-2 px-4 bg-blue-600 text-white rounded font-medium hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div>
            <label htmlFor="launchDate" className="block mb-2 font-semibold">Expected Launch Date:</label>
            <input
              type="date"
              id="launchDate"
              value={launchDate}
              onChange={(e) => setLaunchDate(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleBack}
              className="w-1/3 py-2 px-4 bg-gray-200 text-gray-800 rounded font-medium hover:bg-gray-300 transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleNext}
              disabled={!launchDate}
              className="w-2/3 py-2 px-4 bg-blue-600 text-white rounded font-medium hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-6">
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h3 className="font-bold mb-3 border-b pb-2">Summary</h3>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-600">Company:</dt>
                <dd className="font-medium">{companyName}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">Team Size:</dt>
                <dd className="font-medium">{teamSize}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">Launch Date:</dt>
                <dd className="font-medium">{launchDate}</dd>
              </div>
            </dl>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handleBack}
              disabled={isLoading}
              className="w-1/3 py-2 px-4 bg-gray-200 text-gray-800 rounded font-medium hover:bg-gray-300 disabled:opacity-50 transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleComplete}
              disabled={isLoading}
              className="w-2/3 py-2 px-4 bg-green-600 text-white rounded font-bold hover:bg-green-700 disabled:bg-green-300 transition-colors"
            >
              {isLoading ? 'Completing...' : 'Complete'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OnboardingSurvey;

