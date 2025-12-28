
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ROUTES, CITIES } from '../constants.tsx';
import { Route } from '../types';

interface RoutesExplorerProps {
  onSelectRoute: (route: Route) => void;
}

const RoutesExplorer: React.FC<RoutesExplorerProps> = ({ onSelectRoute }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRoutes = ROUTES.filter(r => {
    const from = CITIES.find(c => c.id === r.from)?.name.toLowerCase() || '';
    const to = CITIES.find(c => c.id === r.to)?.name.toLowerCase() || '';
    return from.includes(searchTerm.toLowerCase()) || to.includes(searchTerm.toLowerCase());
  });

  return (
    <div className="p-6 md:p-12 w-full h-full flex items-start">
      <div className="w-full max-w-md bg-black/60 backdrop-blur-3xl border border-white/10 h-full rounded-[40px] flex flex-col pointer-events-auto shadow-2xl">
        <div className="p-8 border-b border-white/5">
          <h3 className="text-2xl font-black text-white mb-2">Route Explorer</h3>
          <p className="text-sm text-gray-500 mb-6 font-medium">Find your next destination across the Silk Road</p>
          
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search cities..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {filteredRoutes.map((route, i) => {
            const fromCity = CITIES.find(c => c.id === route.from);
            const toCity = CITIES.find(c => c.id === route.to);
            return (
              <motion.div
                key={route.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => onSelectRoute(route)}
                className="group p-5 bg-white/5 border border-white/5 rounded-3xl cursor-pointer hover:bg-white/10 hover:border-blue-500/50 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="text-white font-bold text-lg">{fromCity?.name}</div>
                    <div className="text-blue-500">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
                      </svg>
                    </div>
                    <div className="text-white font-bold text-lg">{toCity?.name}</div>
                  </div>
                  <div className="px-2 py-1 bg-blue-600/20 text-blue-400 text-[10px] font-black rounded-lg uppercase border border-blue-500/20">
                    {route.type}
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-gray-400 text-xs font-semibold">
                  <div className="flex gap-4">
                    <span>{route.duration}</span>
                    <span>{route.distance}km</span>
                  </div>
                  <div className="text-white font-black text-sm">
                    {route.price.toLocaleString()} UZS
                  </div>
                </div>
              </motion.div>
            );
          })}
          
          {filteredRoutes.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-gray-500 font-medium">No routes found for your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RoutesExplorer;
