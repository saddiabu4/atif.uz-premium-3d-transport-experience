
import React from 'react';
import { motion } from 'framer-motion';

interface HomeProps {
  onExplore: () => void;
}

const Home: React.FC<HomeProps> = ({ onExplore }) => {
  return (
    <div className="w-full h-full flex flex-col justify-end p-8 md:p-16">
      <div className="max-w-2xl bg-white/5 backdrop-blur-2xl border border-white/10 p-10 rounded-[32px] pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="inline-block px-4 py-1.5 bg-blue-600/20 text-blue-400 text-xs font-bold rounded-full mb-6 border border-blue-500/30 uppercase tracking-widest">
            The Future of Transit
          </span>
          <h2 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6 tracking-tight">
            Seamless <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Connections</span>
          </h2>
          <p className="text-lg text-gray-400 mb-8 max-w-lg leading-relaxed font-medium">
            Explore intercity bus routes across Uzbekistan in stunning 3D. Real-time availability, secure booking, and premium comfort.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button
              onClick={onExplore}
              className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-500 hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-blue-500/40"
            >
              Explore Map
            </button>
            <button className="px-8 py-4 bg-white/5 text-white border border-white/10 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all">
              Watch Demo
            </button>
          </div>
        </motion.div>
      </div>
      
      {/* Quick Stats */}
      <div className="mt-8 flex gap-12 pointer-events-auto">
        {[
          { val: '12+', label: 'Cities Covered' },
          { val: '45', label: 'Daily Routes' },
          { val: '10k+', label: 'Happy Travelers' },
        ].map((s, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.1 }}
          >
            <div className="text-3xl font-black text-white">{s.val}</div>
            <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Home;
