import React, { useState } from 'react';
import type { CandidateProfile } from '../types';
import { Availability, ExperienceLevel } from '../types';
import { AVAILABILITY_OPTIONS, EXPERIENCE_LEVELS } from '../constants';

interface CandidateFormProps {
  onSubmit: (profile: CandidateProfile) => void;
}

const CandidateForm: React.FC<CandidateFormProps> = ({ onSubmit }) => {
  const [profile, setProfile] = useState<CandidateProfile>({
    skills: '',
    location: '',
    availability: Availability.FLEXIBLE,
    education: '',
    experienceLevel: ExperienceLevel.ENTRY,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(profile);
  };

  return (
    <div className="container mx-auto max-w-2xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-slate-800 text-center mb-2">Create Your Profile</h2>
        <p className="text-center text-slate-500 mb-8">Fill out the details below to find your perfect job match.</p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="skills" className="block text-sm font-medium text-slate-700">Skills</label>
            <textarea
              id="skills"
              name="skills"
              rows={3}
              value={profile.skills}
              onChange={handleChange}
              placeholder="e.g., React, TypeScript, Project Management, Graphic Design"
              required
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-sky-500 focus:border-sky-500 text-slate-900"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-slate-700">Location</label>
              <input
                type="text"
                id="location"
                name="location"
                value={profile.location}
                onChange={handleChange}
                placeholder="e.g., Mumbai, India; New York, NY"
                required
                className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-sky-500 focus:border-sky-500 text-slate-900"
              />
            </div>
            <div>
                <label htmlFor="experienceLevel" className="block text-sm font-medium text-slate-700">Experience Level</label>
                <select
                    id="experienceLevel"
                    name="experienceLevel"
                    value={profile.experienceLevel}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 text-slate-900"
                >
                    {EXPERIENCE_LEVELS.map(level => <option key={level} value={level}>{level}</option>)}
                </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Availability</label>
            <div className="mt-2 flex space-x-4">
              {AVAILABILITY_OPTIONS.map(option => (
                <label key={option} className="inline-flex items-center">
                  <input
                    type="radio"
                    name="availability"
                    value={option}
                    checked={profile.availability === option}
                    onChange={handleChange}
                    className="form-radio h-4 w-4 text-sky-600 focus:ring-sky-500 border-slate-300"
                  />
                  <span className="ml-2 text-slate-700">{option}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="education" className="block text-sm font-medium text-slate-700">Education</label>
            <input
              type="text"
              id="education"
              name="education"
              value={profile.education}
              onChange={handleChange}
              placeholder="e.g., Bachelor's in Computer Science"
              required
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-sky-500 focus:border-sky-500 text-slate-900"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-md hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors"
          >
            Find My Matches
          </button>
        </form>
      </div>
    </div>
  );
};

export default CandidateForm;