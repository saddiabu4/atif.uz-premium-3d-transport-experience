
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Route } from '../types';

interface BookingProps {
  route: Route | null;
  onComplete: () => void;
}

const Booking: React.FC<BookingProps> = ({ route, onComplete }) => {
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [step, setStep] = useState(1);

  const toggleSeat = (id: number) => {
    if (selectedSeats.includes(id)) {
      setSelectedSeats(prev => prev.filter(s => s !== id));
    } else {
      setSelectedSeats(prev => [...prev, id]);
    }
  };

  const seats = Array.from({ length: 24 }, (_, i) => i + 1);
  const occupied = [3, 7, 8, 15, 16];

  return (
    <div className="w-full h-full flex items-center justify-center p-6 md:p-12">
      <div className="w-full max-w-4xl bg-black/40 backdrop-blur-3xl border border-white/10 rounded-[48px] overflow-hidden flex flex-col md:flex-row pointer-events-auto shadow-2xl">
        {/* Left Side: Seat Map */}
        <div className="flex-1 p-10 bg-white/5 flex flex-col items-center">
          <div className="mb-8 text-center">
            <h3 className="text-2xl font-black text-white">Select Seats</h3>
            <p className="text-sm text-gray-500 font-medium">Route: {route?.id || 'Direct'}</p>
          </div>
          
          <div className="w-full max-w-xs bg-gray-900/50 rounded-[40px] p-8 border border-white/5 relative">
            <div className="w-20 h-2 bg-blue-500/50 rounded-full mx-auto mb-10" /> {/* Bus Front Windshield */}
            <div className="grid grid-cols-4 gap-4">
              {seats.map(num => {
                const isOccupied = occupied.includes(num);
                const isSelected = selectedSeats.includes(num);
                const isAisle = num % 4 === 2;
                
                return (
                  <React.Fragment key={num}>
                    <button
                      disabled={isOccupied}
                      onClick={() => toggleSeat(num)}
                      className={`
                        aspect-square rounded-xl text-[10px] font-bold transition-all
                        ${isOccupied ? 'bg-white/5 text-gray-700 cursor-not-allowed' : 
                          isSelected ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.6)]' : 
                          'bg-white/10 text-gray-400 hover:bg-white/20'}
                      `}
                    >
                      {num}
                    </button>
                    {isAisle && <div className="w-4" />}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex gap-6 text-[10px] font-bold uppercase tracking-widest">
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-white/10 rounded" /> Available</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-600 rounded" /> Selected</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-white/5 text-gray-700" /> Booked</div>
          </div>
        </div>

        {/* Right Side: Summary/Form */}
        <div className="w-full md:w-96 p-10 flex flex-col border-l border-white/5">
          <div className="flex-1">
            <h4 className="text-xl font-black text-white mb-6">Order Summary</h4>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Seats</span>
                <span className="text-white font-bold">{selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="text-white font-bold">{(selectedSeats.length * (route?.price || 0)).toLocaleString()} UZS</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Taxes & Fees</span>
                <span className="text-white font-bold">0 UZS</span>
              </div>
              <div className="h-[1px] bg-white/5" />
              <div className="flex justify-between text-xl font-black">
                <span className="text-white">Total</span>
                <span className="text-blue-500">{(selectedSeats.length * (route?.price || 0)).toLocaleString()} UZS</span>
              </div>
            </div>

            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Full Name"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium text-sm"
              />
              <input 
                type="tel" 
                placeholder="+998 (__) ___-__-__"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium text-sm"
              />
            </div>
          </div>

          <button
            disabled={selectedSeats.length === 0}
            onClick={onComplete}
            className={`
              w-full py-4 rounded-2xl font-black text-lg transition-all mt-8
              ${selectedSeats.length > 0 ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20 active:scale-95' : 'bg-white/5 text-gray-500 cursor-not-allowed'}
            `}
          >
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
};

export default Booking;
