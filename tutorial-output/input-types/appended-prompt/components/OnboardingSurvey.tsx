// components/OnboardingSurvey.tsx
import React, { useState } from 'react';
import * as analytics from '../lib/analytics';

const safeFetch = async (url: string, options?: RequestInit): Promise<[Response | null, Error | null]> => {
  return fetch(url, options)
    .then(res => {
      if (!res.ok) {
        return [null, new Error('Failed to save onboarding data.')] as [null, Error];
      }
      return [res, null] as [Response, null];
    })
    .catch(err => [null, err instanceof Error ? err : new Error(String(err))] as [null, Error]);
};

const OnboardingSurvey: React.FC = () => {
  const [step, setStep] = useState(1);
  const [companyName, setCompanyName] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [launchDate, setLaunchDate] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNext = () => {
    setError(null); // Clear any previous errors
    setStep((prevStep) => prevStep + 1);
  };

  const handleComplete = async () => {
    setIsLoading(true);
    setError(null);
    
    const [res, err] = await safeFetch('/api/onboarding', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ companyName, teamSize, launchDate }),
    });

    setIsLoading(false);

    if (err) {
      analytics.track('onboarding_failed', { companyName, teamSize, launchDate, error: err.message });
      setError(err.message || 'An unexpected error occurred.');
      return;
    }

    // Send analytics event
    analytics.track('onboarding_completed', { companyName, teamSize, launchDate });

    alert('Onboarding survey completed successfully!');
    // Optionally, redirect the user or show a success message
  };

  return (
    <div className="max-w-md mx-auto p-5 border border-gray-300 rounded-lg shadow-sm">
      <h2 className="text-center mb-5 text-xl font-semibold">Onboarding Survey - Step {step} of 4</h2>

      {error && <p className="text-red-500 mb-4 font-medium">Error: {error}</p>}

      {step === 1 && (
        <div>
          <label htmlFor="companyName" className="block mb-2 font-bold">Company Name:</label>
          <input
            type="text"
            id="companyName"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="w-full p-2.5 mb-5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your company name"
          />
          <button
            onClick={handleNext}
            disabled={!companyName.trim()}
            className="w-full py-2.5 px-4 bg-blue-500 text-white rounded font-medium disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
          >
            Next
          </button>
        </div>
      )}

      {step === 2 && (
        <div>
          <label htmlFor="teamSize" className="block mb-2 font-bold">Team Size:</label>
          <select
            id="teamSize"
            value={teamSize}
            onChange={(e) => setTeamSize(e.target.value)}
            className="w-full p-2.5 mb-5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select an option</option>
            <option value="1-10">1-10</option>
            <option value="11-50">11-50</option>
            <option value="50+">50+</option>
          </select>
          <button
            onClick={handleNext}
            disabled={!teamSize}
            className="w-full py-2.5 px-4 bg-blue-500 text-white rounded font-medium disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
          >
            Next
          </button>
        </div>
      )}

      {step === 3 && (
        <div>
          <label htmlFor="launchDate" className="block mb-2 font-bold">Expected Launch Date:</label>
          <input
            type="date"
            id="launchDate"
            value={launchDate}
            onChange={(e) => setLaunchDate(e.target.value)}
            className="w-full p-2.5 mb-5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleNext}
            disabled={!launchDate}
            className="w-full py-2.5 px-4 bg-blue-500 text-white rounded font-medium disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
          >
            Next
          </button>
        </div>
      )}

      {step === 4 && (
        <div>
          <div className="mb-6 p-4 bg-gray-50 border border-gray-200 rounded">
            <h3 className="font-bold mb-3 text-lg border-b pb-2">Summary</h3>
            <p className="mb-2"><span className="font-semibold text-gray-700">Company Name:</span> {companyName}</p>
            <p className="mb-2"><span className="font-semibold text-gray-700">Team Size:</span> {teamSize}</p>
            <p className="mb-2"><span className="font-semibold text-gray-700">Expected Launch Date:</span> {launchDate}</p>
          </div>
          <p className="mb-5 text-center text-lg text-gray-700">
            You're all set! Click 'Complete' to finish your onboarding.
          </p>
          <button
            onClick={handleComplete}
            disabled={isLoading}
            className="w-full py-3 px-4 bg-green-600 text-white rounded font-medium disabled:bg-green-400 disabled:cursor-not-allowed hover:bg-green-700 transition-colors"
          >
            {isLoading ? 'Completing...' : 'Complete'}
          </button>
        </div>
      )}
    </div>
  );
};

export default OnboardingSurvey;