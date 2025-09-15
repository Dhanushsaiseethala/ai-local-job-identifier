
import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: '👤',
      title: 'Create Your Profile',
      description: 'Tell us about your skills, location, availability, and what you’re looking for in a job.',
    },
    {
      icon: '🤖',
      title: 'AI Finds Your Jobs',
      description: 'Our intelligent system scans local newspapers, LinkedIn, and job portals for the best opportunities.',
    },
    {
      icon: '✅',
      title: 'Get Your Best Matches',
      description: 'Receive a curated list of the top 20 jobs that align perfectly with your unique profile.',
    },
  ];

  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold text-slate-800">How It Works</h2>
        <p className="mt-4 text-slate-600">A simple, three-step process to land your next local job.</p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={index} className="p-8 bg-slate-50 rounded-xl shadow-md">
              <div className="text-5xl">{step.icon}</div>
              <h3 className="mt-4 text-xl font-semibold text-slate-800">{step.title}</h3>
              <p className="mt-2 text-slate-500">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
