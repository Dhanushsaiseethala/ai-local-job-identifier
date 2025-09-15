
import React from 'react';
import type { Job } from '../types';

interface JobCardProps {
  job: Job;
  isSaved: boolean;
  onSaveToggle: (jobId: string) => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, isSaved, onSaveToggle }) => {
  const getSourceColor = (source: string) => {
    switch (source) {
      case 'LinkedIn': return 'bg-blue-100 text-blue-800';
      case 'Local Newspaper': return 'bg-yellow-100 text-yellow-800';
      case 'Online Job Portal': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Full-time': return 'bg-indigo-100 text-indigo-800';
      case 'Part-time': return 'bg-pink-100 text-pink-800';
      case 'Freelance': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform transform hover:-translate-y-1 hover:shadow-2xl flex flex-col">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start">
            <h3 className="text-xl font-bold text-slate-800">{job.title}</h3>
            <button onClick={() => onSaveToggle(job.id)} className="text-2xl ml-4">
                {isSaved ? '⭐️' : '✩'}
            </button>
        </div>
        <p className="text-md font-semibold text-sky-600 mt-1">{job.company}</p>
        <p className="text-sm text-slate-500 mt-1">{job.location}</p>
        <p className="text-lg font-bold text-slate-700 mt-2">{job.salary}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getSourceColor(job.source)}`}>{job.source}</span>
          <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(job.jobType)}`}>{job.jobType}</span>
        </div>
        <p className="text-sm text-slate-600 mt-4">{job.description}</p>
        <div className="mt-4">
            <h4 className="font-semibold text-slate-700">Requirements:</h4>
            <ul className="list-disc list-inside text-sm text-slate-600 mt-1 space-y-1">
                {job.requirements.map((req, i) => <li key={i}>{req}</li>)}
            </ul>
        </div>
      </div>
      <div className="bg-slate-50 p-4">
        <a href={`mailto:${job.contactInfo}`} className="text-sm text-sky-600 font-semibold hover:underline">
          Contact: {job.contactInfo}
        </a>
      </div>
    </div>
  );
};

export default JobCard;
