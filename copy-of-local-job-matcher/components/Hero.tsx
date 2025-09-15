
import React from 'react';

interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <div className="bg-sky-50 py-20 px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-4xl md:text-6xl font-extrabold text-slate-800 leading-tight">
        Find Jobs That <span className="text-sky-600">Truly Match You</span>
      </h1>
      <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-600">
        Stop scrolling endlessly. Let our AI analyze your profile and find local job opportunities that fit your skills, experience, and lifestyle.
      </p>
      <div className="mt-10">
        <button
          onClick={onGetStarted}
          className="bg-sky-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-sky-700 transition-transform transform hover:scale-105 shadow-lg"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Hero;
