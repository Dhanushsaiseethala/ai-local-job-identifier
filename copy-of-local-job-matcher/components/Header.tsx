
import React from 'react';

interface HeaderProps {
    onTitleClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onTitleClick }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div 
            className="flex items-center cursor-pointer"
            onClick={onTitleClick}
          >
            <span className="text-2xl font-bold text-sky-600">🎯 Local Job Matcher</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
