import React, { useState, useEffect } from 'react';
import { Search, Command, ArrowRight, ShieldAlert, Activity, Cpu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { playHoverSound, playClickSound } from '../../utils/sounds';

const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Toggle on Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        if (!isOpen) playHoverSound();
      }
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleRoute = (path) => {
    playClickSound();
    setIsOpen(false);
    navigate(path);
  };

  const results = [
    { icon: ShieldAlert, title: 'Manage Active Incidents', path: '/incidents', category: 'Emergency' },
    { icon: Activity, title: 'Global Situational Dashboard', path: '/', category: 'Operations' },
    { icon: Cpu, title: 'Check Smart Grid Status', path: '/utilities', category: 'Infrastructure' },
  ].filter(res => res.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fixed inset-0 z-[999] flex items-start justify-center pt-32 px-4 backdrop-blur-md bg-background/80">
      
      <div className="absolute inset-0 z-0" onClick={() => setIsOpen(false)}></div>
      
      <div className="relative z-10 w-full max-w-2xl bg-surface/95 border border-primary-500/20 shadow-[0_0_80px_rgba(14,165,233,0.15)] rounded-2xl overflow-hidden animate-fade-in-up">
        
        {/* Terminal Header */}
        <div className="flex items-center px-4 py-4 border-b border-white/10 bg-primary-900/20">
          <Search className="w-5 h-5 text-primary-500 mr-3 animate-pulse" />
          <input 
            autoFocus
            type="text" 
            placeholder="Execute UrbanPulse directive (e.g. 'View Incidents')" 
            className="flex-1 bg-transparent border-none outline-none text-white text-lg font-light placeholder:text-gray-500 font-sans"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <kbd className="px-2 py-1 bg-white/5 border border-white/10 rounded text-xs text-gray-400 font-mono ring-1 ring-white/5">ESC</kbd>
        </div>
        
        {/* Results Body */}
        <div className="max-h-[50vh] overflow-y-auto no-scrollbar py-2 bg-surface">
          {results.length > 0 ? (
            <div className="px-2">
              <h3 className="px-4 py-2 text-[10px] font-bold text-primary-500 uppercase tracking-widest">Available Directives</h3>
              {results.map((result, idx) => (
                <button 
                  key={idx}
                  onClick={() => handleRoute(result.path)}
                  onMouseEnter={playHoverSound}
                  className="w-full text-left flex items-center justify-between px-4 py-3 hover:bg-white/5 rounded-xl transition-all group focus:outline-none focus:bg-primary-900/30 border border-transparent hover:border-white/5"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center border border-white/10 group-hover:bg-primary-500/20 group-hover:border-primary-500/50 group-hover:text-primary-400 transition-colors text-gray-400">
                      <result.icon className="w-4 h-4" />
                    </div>
                    <span className="text-gray-300 font-medium tracking-wide group-hover:text-white transition-colors">{result.title}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-primary-400 transition-all opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0" />
                </button>
              ))}
            </div>
          ) : (
             <div className="px-6 py-12 text-center text-gray-500">
               <Command className="w-8 h-8 mx-auto mb-4 opacity-50" />
               <p className="font-medium">No matching systems found.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
