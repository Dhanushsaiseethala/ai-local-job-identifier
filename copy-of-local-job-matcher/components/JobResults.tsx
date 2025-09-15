
import React, { useState, useMemo } from 'react';
import type { Job } from '../types';
import JobCard from './JobCard';
import FilterControls from './FilterControls';

interface JobResultsProps {
  jobs: Job[];
  savedJobIds: string[];
  onSaveToggle: (jobId: string) => void;
  onNewSearch: () => void;
}

const JobResults: React.FC<JobResultsProps> = ({ jobs, savedJobIds, onSaveToggle, onNewSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSource, setSelectedSource] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        job.title.toLowerCase().includes(searchLower) ||
        job.company.toLowerCase().includes(searchLower) ||
        job.description.toLowerCase().includes(searchLower) ||
        job.requirements.some(req => req.toLowerCase().includes(searchLower));
      
      const matchesSource = !selectedSource || job.source === selectedSource;
      const matchesType = !selectedType || job.jobType === selectedType;
      const matchesSaved = !savedOnly || savedJobIds.includes(job.id);

      return matchesSearch && matchesSource && matchesType && matchesSaved;
    });
  }, [jobs, searchTerm, selectedSource, selectedType, savedOnly, savedJobIds]);

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-slate-800">Your Job Matches</h2>
        <button
            onClick={onNewSearch}
            className="bg-sky-100 text-sky-700 font-semibold py-2 px-4 rounded-lg hover:bg-sky-200 transition-colors"
        >
            Start New Search
        </button>
      </div>

      <FilterControls 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedSource={selectedSource}
        setSelectedSource={setSelectedSource}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        savedOnly={savedOnly}
        setSavedOnly={setSavedOnly}
        jobCount={filteredJobs.length}
      />

      {filteredJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredJobs.map(job => (
            <JobCard
              key={job.id}
              job={job}
              isSaved={savedJobIds.includes(job.id)}
              onSaveToggle={onSaveToggle}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-lg shadow-md">
            <p className="text-2xl text-slate-500">
                😢
            </p>
          <p className="text-xl font-semibold text-slate-700 mt-4">No jobs match your criteria.</p>
          <p className="text-slate-500 mt-2">Try adjusting your filters or search terms.</p>
        </div>
      )}
    </div>
  );
};

export default JobResults;
