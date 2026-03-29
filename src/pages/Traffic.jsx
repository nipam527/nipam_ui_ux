import React, { useState, useEffect } from 'react';
import { Navigation, Activity, AlertTriangle, Clock, ArrowUp, ArrowDown } from 'lucide-react';

const routeData = [
  { id: 'RT-42', name: 'Interstate 42 Interchange', status: 'critical', delay: '+45min', flow: 22, max: 100 },
  { id: 'SUB-B', name: 'Bridge Sub-Sector B', status: 'warning', delay: '+12min', flow: 65, max: 100 },
  { id: 'IND-T', name: 'Industrial Tunnels', status: 'online', delay: 'Clear', flow: 38, max: 100 },
  { id: 'EXP-1', name: 'City Core Expressway', status: 'online', delay: 'Clear', flow: 51, max: 100 },
  { id: 'AVN-7', name: '7th Avenue Corridor', status: 'warning', delay: '+8min', flow: 72, max: 100 },
];

const hourlyFlow = [40, 55, 80, 62, 91, 100, 74, 88, 50, 67, 77, 59, 84, 70, 45, 60];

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
  return <span>{val.toLocaleString()}{suffix}</span>;
}

const Traffic = () => {
  const [tick, setTick] = useState(0);
  const [flows, setFlows] = useState(routeData.map(r => r.flow));

  useEffect(() => {
    const t = setInterval(() => {
      setTick(p => p + 1);
      setFlows(prev => prev.map(f => Math.min(100, Math.max(10, f + (Math.random() - 0.5) * 8))));
    }, 2000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col w-full font-sans text-white max-w-7xl mx-auto animate-in">
      {/* Header */}
      <div className="flex justify-between items-end mb-8 border-b border-[#171717] pb-5 pt-2">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
            <Navigation className="w-5 h-5 text-black" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight mb-0.5">Mobility & Transit</h1>
            <p className="text-[13px] text-gray-500">Real-time infrastructure velocity and network congestion</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-city-amber animate-pulse"></div>
          <span className="text-[13px] text-gray-400">Network Degraded</span>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Vehicles/Hour', value: 11294, suffix: '', icon: Activity, trend: 'up' },
          { label: 'Avg Speed', value: 42, suffix: ' km/h', icon: Navigation, trend: 'down' },
          { label: 'Active Routes', value: 47, suffix: '', icon: Activity, trend: 'up' },
          { label: 'Incidents', value: 3, suffix: '', icon: AlertTriangle, trend: 'down' },
        ].map((kpi, i) => (
          <div key={i} className="bento-card p-5 bg-[#0A0A0A] border-[#1A1A1A] flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <p className="text-[11px] text-gray-500 uppercase tracking-widest">{kpi.label}</p>
              {kpi.trend === 'up'
                ? <ArrowUp className="w-3.5 h-3.5 text-city-green" />
                : <ArrowDown className="w-3.5 h-3.5 text-city-red" />}
            </div>
            <p className="text-3xl font-bold text-white tracking-tight">
              <AnimatedCounter target={kpi.value} suffix={kpi.suffix} />
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Main Chart */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          <div className="bento-card p-5 bg-[#0A0A0A] border-[#1A1A1A]">
            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-[12px] text-gray-500 uppercase tracking-widest mb-1">Hourly Volume</p>
                <p className="text-xl font-bold text-white">Live Traffic Flow</p>
              </div>
              <Clock className="w-4 h-4 text-gray-600" />
            </div>
            {/* Animated Bar Chart */}
            <div className="flex items-end gap-1.5 h-28 w-full">
              {hourlyFlow.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm transition-all duration-700 hover:opacity-80"
                  style={{
                    height: `${h}%`,
                    background: h > 80 ? '#EF4444' : h > 60 ? '#F59E0B' : '#FFFFFF',
                    opacity: i % 3 === tick % 3 ? 1 : 0.3,
                    transition: 'height 0.7s ease, opacity 0.5s ease'
                  }}
                />
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-gray-600 mt-2">
              <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>Now</span>
            </div>
          </div>

          {/* Live Route Table */}
          <div className="bento-card bg-[#0A0A0A] border-[#1A1A1A] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#171717] bg-[#050505] flex justify-between items-center">
              <p className="text-[13px] font-semibold text-white">Route Congestion</p>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest">Live Updates</span>
            </div>
            {routeData.map((route, i) => (
              <div key={i} className="px-5 py-4 border-b border-[#0D0D0D] hover:bg-[#111] transition-colors group">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-gray-600 font-mono w-12">{route.id}</span>
                    <span className="text-[13px] text-white font-medium group-hover:text-white">{route.name}</span>
                  </div>
                  <span className={`text-[12px] font-bold ${route.status === 'critical' ? 'text-city-red' : route.status === 'warning' ? 'text-city-amber' : 'text-gray-500'}`}>
                    {route.delay}
                  </span>
                </div>
                {/* Animated Flow Bar */}
                <div className="w-full h-1 bg-[#111] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${flows[i]}%`,
                      background: flows[i] > 80 ? '#EF4444' : flows[i] > 60 ? '#F59E0B' : '#FFFFFF'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Fleet */}
        <div className="flex flex-col gap-4">
          {[
            { label: 'Surface Buses', count: 114, status: 'online', color: 'text-city-green' },
            { label: 'Metro Lines', count: 32, status: 'operating', color: 'text-white' },
            { label: 'Ferry Routes', count: 4, status: 'suspended', color: 'text-city-red' },
          ].map((item, i) => (
            <div key={i} className="bento-card p-5 bg-[#0A0A0A] border-[#1A1A1A]">
              <p className="text-[11px] text-gray-500 uppercase tracking-widest mb-3">{item.label}</p>
              <div className="flex justify-between items-end">
                <p className="text-4xl font-bold text-white">{item.count}</p>
                <span className={`text-[10px] uppercase tracking-widest font-bold ${item.color}`}>{item.status}</span>
              </div>
            </div>
          ))}
          <div className="bento-card p-5 bg-[#0A0A0A] border-[#1A1A1A] flex-1">
            <p className="text-[11px] text-gray-500 uppercase tracking-widest mb-4">Network Health</p>
            {[['Sensors Online', '98.4%', 98], ['Signal Coverage', '91.2%', 91], ['Data Latency', '14ms', 95]].map(([l, v, p], i) => (
              <div key={i} className="mb-4">
                <div className="flex justify-between text-[12px] mb-1">
                  <span className="text-gray-400">{l}</span>
                  <span className="text-white font-medium">{v}</span>
                </div>
                <div className="h-1 bg-[#111] rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full animate-in" style={{ width: `${p}%`, transition: 'width 1.5s ease' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Traffic;
