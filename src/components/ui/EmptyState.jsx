import React from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';

const EmptyState = ({ title = "All Systems Nominal", message = "No active threats detected in the city grid. Operational status is totally stable." }) => {
  return (
    <div className="h-full min-h-[300px] w-full bg-stable-900/10 border border-stable-500/10 border-dashed rounded-3xl flex flex-col items-center justify-center p-8 text-center group transition-all hover:bg-stable-900/20">
      <div className="w-16 h-16 rounded-full bg-stable-500/10 border border-stable-500/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-stable-500/20 group-hover:text-stable-400 group-hover:border-stable-500/50 transition-all duration-500 relative">
        <div className="absolute inset-0 bg-stable-500/20 rounded-full animate-ping delay-300 opacity-50"></div>
        <ShieldCheck className="w-8 h-8 text-stable-500/50 group-hover:text-stable-400 transition-colors relative z-10" />
      </div>
      
      <h3 className="text-xl font-bold font-display text-white mb-2 tracking-wide">{title}</h3>
      <p className="text-gray-400 font-light text-sm max-w-[280px] leading-relaxed mb-6">
        {message}
      </p>
      
      <button className="flex items-center gap-2 text-stable-400 font-semibold text-sm hover:text-stable-300 transition-colors bg-stable-500/10 hover:bg-stable-500/20 px-5 py-2.5 rounded-full border border-stable-500/20 interactive">
        Run Diagnostic Scan <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

export default EmptyState;
