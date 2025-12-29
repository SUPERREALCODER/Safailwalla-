
import React from 'react';
import { ServiceCategory } from '../types';

interface NavbarProps {
  category: ServiceCategory;
  setCategory: (cat: ServiceCategory) => void;
  onAdminClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ category, setCategory, onAdminClick }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <i className="fas fa-broom text-white text-xl"></i>
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-blue-900">Safaiwale<span className="text-blue-500">.in</span></span>
          </div>

          <div className="hidden md:flex items-center space-x-1 bg-slate-100 p-1 rounded-full">
            <button
              onClick={() => setCategory(ServiceCategory.HOME)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                category === ServiceCategory.HOME ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              For Home
            </button>
            <button
              onClick={() => setCategory(ServiceCategory.CORPORATE)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                category === ServiceCategory.CORPORATE ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              For Business
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <button onClick={onAdminClick} className="text-slate-400 hover:text-slate-600 transition-colors">
              <i className="fas fa-user-shield"></i>
            </button>
            <a href="tel:+917290003940" className="hidden lg:flex flex-col items-end">
              <span className="text-xs text-slate-500 font-medium">Talk to an Expert</span>
              <span className="text-sm font-bold text-blue-600">+91 7290003940</span>
            </a>
            <button className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
