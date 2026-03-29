import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import { AnimatePresence, motion } from 'framer-motion';

const Layout = () => {
  const location = useLocation();
  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    const bootTimer = setTimeout(() => setInitialLoad(false), 2400); // Optimal time to read terminal boot sequence
    return () => clearTimeout(bootTimer);
  }, []);

  const [bootText, setBootText] = useState('SYSTEM INITIATION PROTOCOL');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!initialLoad) return;
    const texts = [
      'ESTABLISHING SECURE UPLINK...',
      'DECRYPTING SENSOR NODES...',
      'SYNCING MAINFRAME PROTOCOLS...',
      'LOADING MAP TOPOLOGY...',
      'SYSTEM ONLINE.'
    ];
    let i = 0;
    const txtInt = setInterval(() => {
      if (i < texts.length) setBootText(texts[i++]);
    }, 450);
    
    const progInt = setInterval(() => {
      setProgress(p => Math.min(p + (Math.random() * 15), 100));
    }, 100);

    return () => { clearInterval(txtInt); clearInterval(progInt); };
  }, [initialLoad]);

  if (initialLoad) {
    return (
      <div className="fixed inset-0 z-[99999] bg-[#000000] flex flex-col items-center justify-center p-8 font-mono animate-in">
         <div className="w-full max-w-[400px] flex flex-col gap-6">
            
            <div className="flex flex-col items-center text-center">
               {/* Minimalist Grid Spinner */}
               <div className="w-12 h-12 border border-[#1A1A1A] mb-8 relative flex flex-wrap justify-between p-1 animate-spin-slow">
                  <div className="w-2 h-2 bg-white/20 animate-pulse"></div>
                  <div className="w-2 h-2 bg-white/40 animate-pulse" style={{ animationDelay: '100ms' }}></div>
                  <div className="w-2 h-2 bg-white/60 animate-pulse" style={{ animationDelay: '200ms' }}></div>
                  <div className="w-2 h-2 bg-white/80 animate-pulse" style={{ animationDelay: '300ms' }}></div>
               </div>
               <h1 className="text-sm font-bold text-white tracking-[0.3em] uppercase mb-2">UrbanPulse v6.0.4</h1>
               <div className="h-4 flex items-center justify-center">
                   <p className="text-[10px] text-city-muted tracking-widest uppercase">{bootText}</p>
               </div>
            </div>

            {/* Flat Boot Progress */}
            <div className="flex flex-col gap-2">
               <div className="flex justify-between items-end text-[9px] text-city-muted tracking-widest">
                  <span>BOOT SEQUENCE</span>
                  <span className="text-white font-bold">{Math.floor(progress)}%</span>
               </div>
               <div className="w-full h-[1px] bg-[#1A1A1A] relative">
                  <div className="absolute top-0 left-0 h-[1px] bg-white transition-all duration-100" style={{ width: `${progress}%` }}></div>
               </div>
            </div>

         </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000000] text-city-text font-sans leading-none flex flex-col lg:flex-row relative">
      <Navbar />
      
      <main className="flex-1 w-full pl-20 lg:pl-[220px] flex flex-col min-h-screen relative z-10 overflow-x-hidden">
        <div className="flex-1 w-full flex flex-col p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="w-full flex-1 flex flex-col"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default Layout;
