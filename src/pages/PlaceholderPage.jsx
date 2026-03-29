import React from 'react';
import { Construction } from 'lucide-react';

const PlaceholderPage = ({ title }) => {
  return (
    <div className="flex-1 w-full h-full flex flex-col items-center justify-center relative min-h-[60vh]">
       {/* Ambient glow matching the theme */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="w-24 h-24 rounded-3xl bg-surface border border-white/5 flex items-center justify-center mb-8 shadow-2xl relative">
        <Construction className="w-10 h-10 text-primary-400" />
      </div>

      <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white text-center tracking-tight mb-4">
        {title} <span className="text-gray-600 block text-2xl mt-2 font-mono uppercase tracking-widest font-normal">Grid Initializing</span>
      </h1>

      <p className="max-w-md text-center text-gray-400 font-light leading-relaxed">
        This sub-system is currently establishing real-time telemetry connections with municipal infrastructure. Module will come online shortly.
      </p>
    </div>
  );
};

export default PlaceholderPage;
