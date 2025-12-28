
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <div className="p-8 md:p-16 h-full flex items-center">
      <div className="w-full max-w-3xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[40px] p-12 pointer-events-auto">
        <h2 className="text-4xl font-black text-white mb-8">Redefining Intercity <br /><span className="text-blue-500">Travel in Uzbekistan</span></h2>
        
        <div className="space-y-8 text-gray-400 font-medium leading-relaxed">
          <p>
            ATIF.UZ was founded with a single mission: to modernize the passenger transport infrastructure of Uzbekistan through digital innovation and premium service standards.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-white">
            <div className="space-y-2">
              <div className="text-blue-500 font-black text-2xl">01</div>
              <h4 className="font-bold">Visual Planning</h4>
              <p className="text-sm text-gray-500">Our 3D map engine allows you to visualize routes and terrain before you even step onto the bus.</p>
            </div>
            <div className="space-y-2">
              <div className="text-blue-500 font-black text-2xl">02</div>
              <h4 className="font-bold">Real-time Tracking</h4>
              <p className="text-sm text-gray-500">Know exactly where your vehicle is. Minimal waiting, maximum efficiency.</p>
            </div>
            <div className="space-y-2">
              <div className="text-blue-500 font-black text-2xl">03</div>
              <h4 className="font-bold">Modern Fleet</h4>
              <p className="text-sm text-gray-500">Partnership with verified operators using high-end buses equipped with Wi-Fi and climate control.</p>
            </div>
            <div className="space-y-2">
              <div className="text-blue-500 font-black text-2xl">04</div>
              <h4 className="font-bold">Secure Payments</h4>
              <p className="text-sm text-gray-500">Integrations with Payme, Click, and international cards for seamless checkout.</p>
            </div>
          </div>
          
          <p className="pt-4 italic border-t border-white/5">
            "Connecting cities, culture, and people with a touch of tomorrow."
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
