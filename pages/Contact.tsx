
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="p-8 md:p-16 h-full flex items-center justify-center">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 pointer-events-auto">
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[40px] p-12">
          <h2 className="text-3xl font-black text-white mb-6">Need Assistance?</h2>
          <p className="text-gray-400 mb-10 font-medium">Our support team is available 24/7 to help you with bookings, cancellations, or route information.</p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122l-2.19.547a1.745 1.745 0 0 1-1.657-.459L5.482 8.062a1.745 1.745 0 0 1-.46-1.657l.548-2.19a.678.678 0 0 0-.122-.58L3.654 1.328z"/></svg>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Call Center</div>
                <div className="text-white font-bold text-lg">+998 71 200-XX-XX</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2zm13 2.383-4.758 2.855L15 11.114v-5.73zm-.034 6.878L9.271 8.82 8 9.583 6.728 8.82l-5.694 3.44A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.739zM1 11.114l4.758-2.876L1 5.383v5.73z"/></svg>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Email Support</div>
                <div className="text-white font-bold text-lg">support@atif.uz</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[40px] p-12">
          <h3 className="text-xl font-bold text-white mb-6">Send a Message</h3>
          <form className="space-y-4">
            <input type="text" placeholder="Subject" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium text-sm" />
            <textarea rows={4} placeholder="How can we help?" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium text-sm"></textarea>
            <button className="w-full py-4 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-500 transition-all shadow-lg active:scale-95">Send Request</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
