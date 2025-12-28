
import React from 'react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onViewChange }) => {
  const navItems: { label: string; view: ViewState }[] = [
    { label: 'Map', view: 'HOME' },
    { label: 'Explorer', view: 'ROUTES' },
    { label: 'About', view: 'ABOUT' },
    { label: 'Support', view: 'CONTACT' },
  ];

  return (
    <nav className="p-6 flex items-center justify-between pointer-events-auto">
      <div 
        className="flex items-center gap-3 cursor-pointer group"
        onClick={() => onViewChange('HOME')}
      >
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.5)] group-hover:scale-110 transition-transform">
          <span className="text-white font-black text-xl italic">A</span>
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-tighter text-white">ATIF<span className="text-blue-500">.UZ</span></h1>
          <p className="text-[9px] uppercase tracking-widest text-gray-500 font-bold">Intercity Transport Hub</p>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-1 bg-white/5 backdrop-blur-xl p-1 rounded-2xl border border-white/10">
        {navItems.map((item) => (
          <button
            key={item.view}
            onClick={() => onViewChange(item.view)}
            className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
              currentView === item.view 
                ? 'bg-blue-600 text-white shadow-lg' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <button 
        onClick={() => onViewChange('BOOKING')}
        className="px-6 py-2.5 bg-white text-black font-bold rounded-xl text-sm hover:bg-blue-600 hover:text-white transition-all shadow-xl shadow-white/5 active:scale-95"
      >
        Quick Book
      </button>
    </nav>
  );
};

export default Navbar;
