// components/OnboardingSurvey.tsx
import React, { useState } from 'react';
import { track } from '../lib/analytics';

const OnboardingSurvey: React.FC = () => {
  const [step, setStep] = useState(1);
  const [companyName, setCompanyName] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [expectedLaunchDate, setExpectedLaunchDate] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNext = () => {
    setError(null); // Clear any previous errors
    setStep((prevStep) => prevStep + 1);
  };

  const handleComplete = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/onboarding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ companyName, teamSize, expectedLaunchDate }),
      });

      if (!response.ok) {
        throw new Error('Failed to save onboarding data.');
      }

      // Send analytics event
      track('onboarding_completed', { companyName, teamSize, expectedLaunchDate });

      alert('Onboarding survey completed successfully!');
      // Optionally, redirect the user or show a success message
    } catch (err: any) {
      console.error('Onboarding error:', err);
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto', border: '1px solid #ccc', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Onboarding Survey - Step {step} of 4</h2>

      {error && (
        <div style={{ padding: '10px', backgroundColor: '#fff5f5', border: '1px solid #feb2b2', borderRadius: '4px', marginBottom: '15px' }}>
          <p style={{ color: '#c53030', margin: 0, fontSize: '14px' }}><strong>Error:</strong> {error}</p>
        </div>
      )}

      {step === 1 && (
        <div>
          <label htmlFor="companyName" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Company Name:</label>
          <input
            type="text"
            id="companyName"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            style={{ width: '100%', padding: '10px', marginBottom: '20px', border: '1px solid #ddd', borderRadius: '4px' }}
            placeholder="Enter your company name"
          />
          <button
            onClick={handleNext}
            disabled={!companyName.trim()}
            style={{ width: '100%', padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}
          >
            Next
          </button>
        </div>
      )}

      {step === 2 && (
        <div>
          <label htmlFor="teamSize" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Team Size:</label>
          <select
            id="teamSize"
            value={teamSize}
            onChange={(e) => setTeamSize(e.target.value)}
            style={{ width: '100%', padding: '10px', marginBottom: '20px', border: '1px solid #ddd', borderRadius: '4px' }}
          >
            <option value="">Select an option</option>
            <option value="1-10">1-10</option>
            <option value="11-50">11-50</option>
            <option value="50+">50+</option>
          </select>
          <button
            onClick={handleNext}
            disabled={!teamSize}
            style={{ width: '100%', padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}
          >
            Next
          </button>
        </div>
      )}

      {step === 3 && (
        <div>
          <label htmlFor="expectedLaunchDate" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Expected Launch Date:</label>
          <input
            type="date"
            id="expectedLaunchDate"
            value={expectedLaunchDate}
            onChange={(e) => setExpectedLaunchDate(e.target.value)}
            style={{ width: '100%', padding: '10px', marginBottom: '20px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
          <button
            onClick={handleNext}
            disabled={!expectedLaunchDate}
            style={{ width: '100%', padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}
          >
            Next
          </button>
        </div>
      )}

      {step === 4 && (
        <div>
          <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '4px', border: '1px solid #e9ecef' }}>
            <h3 style={{ marginTop: 0, marginBottom: '10px', fontSize: '16px' }}>Summary</h3>
            <p style={{ margin: '5px 0' }}><strong>Company:</strong> {companyName}</p>
            <p style={{ margin: '5px 0' }}><strong>Team Size:</strong> {teamSize}</p>
            <p style={{ margin: '5px 0' }}><strong>Launch Date:</strong> {expectedLaunchDate}</p>
          </div>
          <p style={{ marginBottom: '20px', textAlign: 'center', fontSize: '1.1em' }}>
            Ready to get started?
          </p>
          <button
            onClick={handleComplete}
            disabled={isLoading}
            style={{ width: '100%', padding: '12px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '18px' }}
          >
            {isLoading ? 'Completing...' : 'Complete'}
          </button>
        </div>
      )}
    </div>
  );
};

export default OnboardingSurvey;
