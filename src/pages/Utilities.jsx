import React, { useState, useEffect } from 'react';
import { Zap, Activity, Battery, Server, TrendingUp, AlertOctagon } from 'lucide-react';

const substations = [
  { id: 'SUB-A1', location: 'Downtown Core', load: 82, voltage: '138kV', status: 'stable' },
  { id: 'SUB-A2', location: 'Industrial Park', load: 94, voltage: '138kV', status: 'warning' },
  { id: 'SUB-B1', location: 'Residential East', load: 45, voltage: '69kV', status: 'stable' },
  { id: 'SUB-B2', location: 'Tech Sector', load: 88, voltage: '230kV', status: 'warning' },
  { id: 'SUB-C1', location: 'Uptown Medical', load: 61, voltage: '138kV', status: 'stable' },
  { id: 'SUB-C2', location: 'Port Authority', load: 99, voltage: '230kV', status: 'critical' },
];

function AnimatedCounter({ target, suffix = '' }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / 40;
    const t = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(t); }
      else setVal(Math.floor(start));
    }, 30);
    return () => clearInterval(t);
  }, [target]);
  return <span>{val}{suffix}</span>;
}

const Utilities = () => {
  const [loads, setLoads] = useState(substations.map(s => s.load));
  const [freq, setFreq] = useState(59.98);

  useEffect(() => {
    const t = setInterval(() => {
      setLoads(prev => prev.map((l, i) => Math.min(100, Math.max(20, l + (Math.random() - 0.5) * 3))));
      setFreq(59.96 + Math.random() * 0.06);
    }, 2500);
    return () => clearInterval(t);
  }, []);

  const getColor = (load) => load > 90 ? '#EF4444' : load > 75 ? '#F59E0B' : '#10B981';

  return (
    <div className="flex flex-col w-full font-sans text-white max-w-7xl mx-auto animate-in">
      <div className="flex justify-between items-end mb-8 border-b border-[#171717] pb-5 pt-2">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-city-green rounded-lg flex items-center justify-center flex-shrink-0">
            <Zap className="w-5 h-5 text-black" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight mb-0.5">Power Grid & Utilities</h1>
            <p className="text-[13px] text-gray-500">Electrical network distribution and load balancing</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-city-red animate-pulse"></div>
          <span className="text-[13px] text-city-red font-medium">1 Node Critical</span>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bento-card p-5 bg-[#0A0A0A] border-[#1A1A1A] flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-3 text-gray-500"><Activity className="w-4 h-4" /><p className="text-[10px] uppercase tracking-widest">Total Output</p></div>
          <p className="text-3xl font-bold text-white"><AnimatedCounter target={12} suffix=".4 GW" /></p>
        </div>
        <div className="bento-card p-5 bg-[#0A0A0A] border-[#1A1A1A] flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-3 text-gray-500"><Battery className="w-4 h-4" /><p className="text-[10px] uppercase tracking-widest">Reserve Bank</p></div>
          <p className="text-3xl font-bold text-white"><AnimatedCounter target={410} suffix=" MWh" /></p>
        </div>
        <div className="bento-card p-5 bg-[#0A0A0A] border-[#1A1A1A] flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-3 text-gray-500"><Server className="w-4 h-4" /><p className="text-[10px] uppercase tracking-widest">Grid Load</p></div>
          <p className="text-3xl font-bold text-white"><AnimatedCounter target={74} suffix="%" /></p>
        </div>
        <div className="bento-card p-5 bg-[#0A0A0A] border-[#1A1A1A] flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-3 text-gray-500"><Zap className="w-4 h-4" /><p className="text-[10px] uppercase tracking-widest">Frequency</p></div>
          <div className="flex items-end gap-2">
            <p className="text-3xl font-bold text-white font-mono">{freq.toFixed(2)}</p>
            <p className="text-[13px] text-gray-500 mb-0.5">Hz</p>
          </div>
        </div>
      </div>

      {/* Substation Grid */}
      <div className="bento-card bg-[#0A0A0A] border-[#1A1A1A] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#171717] bg-[#050505] flex justify-between items-center">
          <p className="text-[13px] font-semibold text-white">Substation Array — Live Load</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[10px] text-gray-600"><span className="w-2 h-2 rounded-full bg-city-red inline-block"></span>Critical</span>
            <span className="flex items-center gap-1.5 text-[10px] text-gray-600"><span className="w-2 h-2 rounded-full bg-city-amber inline-block"></span>Warning</span>
            <span className="flex items-center gap-1.5 text-[10px] text-gray-600"><span className="w-2 h-2 rounded-full bg-city-green inline-block"></span>Stable</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-x divide-[#171717]">
          {substations.map((sub, i) => {
            const liveLoad = Math.round(loads[i]);
            const color = getColor(liveLoad);
            return (
              <div key={sub.id} className="p-5 bg-[#0A0A0A] hover:bg-[#0D0D0D] transition-colors border-b border-[#111]">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-[10px] text-gray-600 font-mono mb-0.5">{sub.id}</p>
                    <p className="text-[14px] text-white font-semibold">{sub.location}</p>
                  </div>
                  <div className="w-2.5 h-2.5 rounded-full mt-1 flex-shrink-0" style={{ background: color, boxShadow: `0 0 8px ${color}66` }} />
                </div>
                <div className="mb-2">
                  <div className="flex justify-between text-[11px] mb-1.5">
                    <span className="text-gray-500">Load</span>
                    <span className="font-bold" style={{ color }}>{liveLoad}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#111] rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-[1200ms]" style={{ width: `${liveLoad}%`, background: color }} />
                  </div>
                </div>
                <p className="text-[10px] text-gray-600 mt-2">{sub.voltage}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Utilities;
