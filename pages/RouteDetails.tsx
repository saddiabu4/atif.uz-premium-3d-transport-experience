
import React from 'react';
import { motion } from 'framer-motion';
import { Route, City } from '../types';
import { CITIES } from '../constants.tsx';

interface RouteDetailsProps {
  route: Route | null;
  onBook: () => void;
  onBack: () => void;
}

const RouteDetails: React.FC<RouteDetailsProps> = ({ route, onBook, onBack }) => {
  if (!route) return null;

  const fromCity = CITIES.find(c => c.id === route.from);
  const toCity = CITIES.find(c => c.id === route.to);

  return (
    <div className="p-8 md:p-16 h-full flex flex-col items-end justify-center">
      <div className="w-full max-w-xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[40px] p-10 pointer-events-auto relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 blur-[80px]" />
        
        <button 
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors font-bold text-sm uppercase tracking-widest"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
            <path d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/>
          </svg>
          Back to Explorer
        </button>

        <div className="flex items-center gap-4 mb-10">
          <div className="w-16 h-16 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-500 text-2xl font-black">
            {route.type === 'bus' ? 'B' : 'M'}
          </div>
          <div>
            <h2 className="text-3xl font-black text-white">{fromCity?.name} — {toCity?.name}</h2>
            <p className="text-blue-500 font-bold tracking-widest uppercase text-[10px]">{route.frequency}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-12">
          {[
            { label: 'Travel Distance', val: `${route.distance} km` },
            { label: 'Approx. Duration', val: route.duration },
            { label: 'Ticket Price', val: `${route.price.toLocaleString()} UZS` },
            { label: 'Vehicle Type', val: route.type === 'bus' ? 'Yutong ZK6122' : 'Mercedes Sprinter' },
          ].map((item, i) => (
            <div key={i}>
              <div className="text-gray-500 text-[10px] font-black uppercase tracking-wider mb-1">{item.label}</div>
              <div className="text-white text-xl font-bold">{item.val}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <button
            onClick={onBook}
            className="w-full py-5 bg-white text-black font-black text-lg rounded-2xl hover:bg-blue-600 hover:text-white transition-all shadow-xl active:scale-95"
          >
            Reserve Your Seat
          </button>
          <p className="text-center text-xs text-gray-500 font-medium">Free cancellation up to 24 hours before departure</p>
        </div>
      </div>
    </div>
  );
};

export default RouteDetails;
