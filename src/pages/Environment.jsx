import React, { useState, useEffect } from 'react';
import { CloudLightning, Wind, Droplets, Thermometer, Eye } from 'lucide-react';

const pollutants = [
  { label: 'PM2.5', value: 24.5, unit: 'µg/m³', max: 50, status: 'moderate' },
  { label: 'PM10', value: 41.2, unit: 'µg/m³', max: 100, status: 'good' },
  { label: 'NO₂', value: 12.1, unit: 'µg/m³', max: 40, status: 'good' },
  { label: 'O₃ Ozone', value: 48.3, unit: 'ppb', max: 70, status: 'moderate' },
  { label: 'CO', value: 0.8, unit: 'mg/m³', max: 10, status: 'good' },
];

const aqiHistory = [68, 72, 79, 84, 81, 76, 83, 88, 84, 80, 77, 84];

function AnimatedCounter({ target, decimals = 0, suffix = '' }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / 40;
    const t = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(t); }
      else setVal(parseFloat(start.toFixed(decimals)));
    }, 30);
    return () => clearInterval(t);
  }, [target]);
  return <span>{val}{suffix}</span>;
}

const Environment = () => {
  const [liveValues, setLiveValues] = useState(pollutants.map(p => p.value));
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => {
      setLiveValues(prev => prev.map((v, i) => parseFloat(Math.max(1, v + (Math.random() - 0.5) * 1.5).toFixed(1))));
      setTime(new Date());
    }, 3000);
    return () => clearInterval(t);
  }, []);

  const getColor = (pct) => pct > 0.7 ? '#EF4444' : pct > 0.45 ? '#F59E0B' : '#10B981';

  return (
    <div className="flex flex-col w-full font-sans text-white max-w-7xl mx-auto animate-in">
      {/* Header */}
      <div className="flex justify-between items-end mb-8 border-b border-[#171717] pb-5 pt-2">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-city-amber rounded-lg flex items-center justify-center flex-shrink-0">
            <CloudLightning className="w-5 h-5 text-black" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight mb-0.5">Atmospherics & Environment</h1>
            <p className="text-[13px] text-gray-500">Real-time air quality, meteorology & sensor networks</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-gray-600 mb-1 uppercase tracking-widest">Last Updated</p>
          <p className="text-[13px] text-white font-mono">{time.toLocaleTimeString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* AQI Hero */}
        <div className="lg:col-span-3 bento-card p-6 bg-[#0A0A0A] border-[#1A1A1A] flex flex-col justify-between min-h-[220px]">
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-3">AQI Index</p>
            <div className="relative w-full flex flex-col items-center py-4">
              {/* Circular meter using SVG */}
              <svg viewBox="0 0 100 60" className="w-40 h-24">
                <path d="M 10 55 A 40 40 0 0 1 90 55" fill="none" stroke="#1A1A1A" strokeWidth="6" strokeLinecap="round" />
                <path d="M 10 55 A 40 40 0 0 1 90 55" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round"
                  strokeDasharray="126" strokeDashoffset={126 - (84 / 300 * 126)} className="transition-all duration-1000" />
                <text x="50" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="bold" fontFamily="Inter">84</text>
              </svg>
              <div className="mt-1 border border-city-amber/30 bg-city-amber/10 text-city-amber text-[10px] uppercase tracking-widest px-3 py-1 rounded">
                Moderate
              </div>
            </div>
          </div>
          <div className="border-t border-[#1A1A1A] pt-4 flex justify-between text-[11px]">
            <div><p className="text-gray-600 mb-1">Today Peak</p><p className="text-white font-bold">92 AQI</p></div>
            <div className="text-right"><p className="text-gray-600 mb-1">Yesterday</p><p className="text-white font-bold">76 AQI</p></div>
          </div>
        </div>

        {/* Pollutant Bars */}
        <div className="lg:col-span-5 bento-card p-6 bg-[#0A0A0A] border-[#1A1A1A] flex flex-col justify-between">
          <div className="flex justify-between items-center mb-5">
            <p className="text-[13px] font-semibold text-white">Pollutant Analysis</p>
            <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
          </div>
          <div className="flex flex-col gap-4 flex-1 justify-center">
            {pollutants.map((p, i) => {
              const pct = liveValues[i] / p.max;
              const color = getColor(pct);
              return (
                <div key={i}>
                  <div className="flex justify-between items-center mb-1.5">
                    <p className="text-[12px] text-gray-400 font-medium">{p.label}</p>
                    <p className="text-[12px] text-white font-bold font-mono">{liveValues[i]} <span className="text-gray-600 font-normal text-[10px]">{p.unit}</span></p>
                  </div>
                  <div className="w-full h-1.5 bg-[#111] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{ width: `${Math.min(100, pct * 100)}%`, background: color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weather Metrics */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          {[
            { icon: Thermometer, label: 'Temperature', value: '22.4', unit: '°C', sub: 'Feels Like 20.1°C' },
            { icon: Wind, label: 'Wind Vector', value: '14.2', unit: 'km/h', sub: 'Northeast Direction' },
            { icon: Droplets, label: 'Humidity', value: '61', unit: '%', sub: 'Dew Point 14.2°C' },
            { icon: Eye, label: 'Visibility', value: '9.8', unit: 'km', sub: 'Clear Conditions' },
          ].map((item, i) => (
            <div key={i} className="bento-card p-4 bg-[#0A0A0A] border-[#1A1A1A] flex items-center gap-4">
              <div className="w-9 h-9 bg-[#111] border border-[#1A1A1A] rounded-lg flex items-center justify-center flex-shrink-0">
                <item.icon className="w-4 h-4 text-gray-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-gray-600 uppercase tracking-widest mb-0.5">{item.label}</p>
                <div className="flex items-baseline gap-1">
                  <p className="text-xl font-bold text-white">{item.value}</p>
                  <p className="text-[11px] text-gray-500">{item.unit}</p>
                </div>
              </div>
              <p className="text-[10px] text-gray-600 text-right max-w-[90px] leading-relaxed">{item.sub}</p>
            </div>
          ))}
        </div>

        {/* AQI History Chart */}
        <div className="lg:col-span-12 bento-card p-5 bg-[#0A0A0A] border-[#1A1A1A]">
          <div className="flex justify-between items-center mb-4">
            <p className="text-[13px] font-semibold text-white">24-Hour AQI Trend</p>
            <p className="text-[10px] text-gray-600 uppercase tracking-widest">Hourly Averages</p>
          </div>
          <div className="flex items-end gap-2 h-20 w-full">
            {aqiHistory.map((h, i) => {
              const pct = h / 150;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full rounded-sm transition-all duration-700"
                    style={{
                      height: `${(h / 100) * 100}%`,
                      background: h > 80 ? '#EF4444' : h > 70 ? '#F59E0B' : '#10B981',
                      opacity: 0.7
                    }}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex justify-between text-[10px] text-gray-600 mt-2">
            {['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', 'Now'].map(t => <span key={t}>{t}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Environment;
