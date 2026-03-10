import React from 'react';
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 w-full bg-white border-b border-gray-100 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-heading">
            The Gentleman's Quarter
          </Link>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          <a href="#services" className="text-sm font-medium text-heading hover:text-primary transition-colors">Services</a>
          <a href="#queue" className="text-sm font-medium text-heading hover:text-primary transition-colors">Walk-In Queue</a>
          <Link 
            to="/book" 
            className="bg-primary text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-red-700 transition-all shadow-sm"
          >
            Book Now
          </Link>
        </div>

        <div className="md:hidden">
          <span className="iconify" data-icon="lucide:menu" style={{ fontSize: '24px' }}></span>
        </div>
      </nav>
    </header>
  );
};