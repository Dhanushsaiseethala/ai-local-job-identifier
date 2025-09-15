
import React from 'react';
import { JOB_SOURCES, JOB_TYPES } from '../constants';
import type { JobSource, JobType } from '../types';

interface FilterControlsProps {
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    selectedSource: string;
    setSelectedSource: (source: string) => void;
    selectedType: string;
    setSelectedType: (type: string) => void;
    savedOnly: boolean;
    setSavedOnly: (saved: boolean) => void;
    jobCount: number;
}

const FilterControls: React.FC<FilterControlsProps> = ({
    searchTerm,
    setSearchTerm,
    selectedSource,
    setSelectedSource,
    selectedType,
    setSelectedType,
    savedOnly,
    setSavedOnly,
    jobCount
}) => {
    return (
        <div className="bg-white p-4 rounded-xl shadow-md mb-8 sticky top-20 z-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div className="md:col-span-2">
                    <label htmlFor="search" className="block text-sm font-medium text-slate-700">Search Jobs</label>
                    <input
                        type="text"
                        id="search"
                        placeholder="Search by title, company, or skill..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-sky-500 focus:border-sky-500"
                    />
                </div>
                <div>
                    <label htmlFor="source" className="block text-sm font-medium text-slate-700">Source</label>
                    <select
                        id="source"
                        value={selectedSource}
                        onChange={(e) => setSelectedSource(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500"
                    >
                        <option value="">All Sources</option>
                        {JOB_SOURCES.map(source => <option key={source} value={source}>{source}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="type" className="block text-sm font-medium text-slate-700">Job Type</label>
                    <select
                        id="type"
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500"
                    >
                        <option value="">All Types</option>
                        {JOB_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                    </select>
                </div>
                 <div className="flex items-center justify-between col-span-1 md:col-span-4 mt-2">
                    <div className="flex items-center">
                        <input
                            id="saved-only"
                            type="checkbox"
                            checked={savedOnly}
                            onChange={(e) => setSavedOnly(e.target.checked)}
                            className="h-4 w-4 text-sky-600 border-gray-300 rounded focus:ring-sky-500"
                        />
                        <label htmlFor="saved-only" className="ml-2 block text-sm text-gray-900">
                            Show Saved Jobs Only ⭐️
                        </label>
                    </div>
                    <span className="text-sm font-medium text-slate-600">{jobCount} jobs found</span>
                </div>
            </div>
        </div>
    );
};

export default FilterControls;
