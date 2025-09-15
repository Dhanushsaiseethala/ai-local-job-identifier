
import React, { useState } from 'react';
import type { CandidateProfile, Job } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import CandidateForm from './components/CandidateForm';
import JobResults from './components/JobResults';
import Spinner from './components/Spinner';
import { fetchJobMatches } from './services/geminiService';
import useLocalStorage from './hooks/useLocalStorage';

type Page = 'landing' | 'form' | 'results';

const App: React.FC = () => {
  const [page, setPage] = useState<Page>('landing');
  const [isLoading, setIsLoading] = useState(false);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [savedJobIds, setSavedJobIds] = useLocalStorage<string[]>('savedJobs', []);

  const handleGetStarted = () => {
    setPage('form');
    setError(null);
  };

  const handleProfileSubmit = async (profile: CandidateProfile) => {
    setIsLoading(true);
    setError(null);
    setPage('results'); // Move to results page to show loader
    try {
      const matchedJobs = await fetchJobMatches(profile);
      setJobs(matchedJobs);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
      setPage('form'); // Go back to form on error
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveToggle = (jobId: string) => {
    setSavedJobIds(prev =>
      prev.includes(jobId)
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };
  
  const resetToLanding = () => {
    setPage('landing');
    setJobs([]);
    setError(null);
  }

  const renderContent = () => {
    if (isLoading) {
        return (
            <div className="flex-grow flex flex-col justify-center items-center text-center p-8">
                <Spinner />
                <p className="text-xl font-semibold text-slate-700 mt-6">Finding your perfect match...</p>
                <p className="text-slate-500 mt-2">Our AI is analyzing your profile and scanning thousands of job posts.</p>
            </div>
        );
    }

    if (page === 'results') {
      return <JobResults jobs={jobs} savedJobIds={savedJobIds} onSaveToggle={handleSaveToggle} onNewSearch={handleGetStarted} />;
    }

    if (page === 'form') {
      return (
        <>
            {error && (
                <div className="container mx-auto max-w-2xl px-4 mt-4">
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">
                        <strong className="font-bold">Oh no! </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                </div>
            )}
            <CandidateForm onSubmit={handleProfileSubmit} />
        </>
      );
    }

    // Default to landing page
    return (
      <>
        <Hero onGetStarted={handleGetStarted} />
        <HowItWorks />
      </>
    );
  };


  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Header onTitleClick={resetToLanding} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
