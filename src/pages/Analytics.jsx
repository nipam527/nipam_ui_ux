import React, { useState, useEffect } from 'react';
import { LineChart, TrendingUp, TrendingDown, Users, Activity } from 'lucide-react';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const trafficData = [42, 38, 55, 60, 72, 68, 80, 88, 74, 66, 58, 91];
const aqiData = [88, 92, 76, 68, 74, 80, 84, 90, 78, 72, 82, 76];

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

const Analytics = () => {
  const [activeTab, setActiveTab] = useState('traffic');

  const data = activeTab === 'traffic' ? trafficData : aqiData;
  const maxVal = Math.max(...data);

  const points = data.map((v, i) => ({
    x: (i / (data.length - 1)) * 100,
    y: 100 - (v / maxVal) * 90,
  }));

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaD = `${pathD} L 100 100 L 0 100 Z`;

  return (
    <div className="flex flex-col w-full font-sans text-white max-w-7xl mx-auto animate-in">
      <div className="flex justify-between items-end mb-8 border-b border-[#171717] pb-5 pt-2">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
            <LineChart className="w-5 h-5 text-black" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight mb-0.5">Analytics Core</h1>
            <p className="text-[13px] text-gray-500">Longitudinal performance tracking and trend analysis</p>
          </div>
        </div>
        <div className="flex border border-[#1A1A1A] rounded-lg overflow-hidden">
          {['traffic', 'aqi', 'power'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-[12px] uppercase tracking-widest font-medium transition-colors ${activeTab === tab ? 'bg-white text-black' : 'text-gray-500 hover:text-white'}`}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Events', value: 142891, trend: '+12%', up: true },
          { label: 'Avg Response', value: 384, suffix: 's', trend: '-8%', up: false },
          { label: 'Sensor Uptime', value: 99, suffix: '%', trend: '+0.2%', up: true },
          { label: 'Active Users', value: 1402, trend: '+5%', up: true },
        ].map((kpi, i) => (
          <div key={i} className="bento-card p-5 bg-[#0A0A0A] border-[#1A1A1A]">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-3">{kpi.label}</p>
            <p className="text-3xl font-bold text-white mb-2"><AnimatedCounter target={kpi.value} suffix={kpi.suffix || ''} /></p>
            <div className="flex items-center gap-1">
              {kpi.up ? <TrendingUp className="w-3 h-3 text-city-green" /> : <TrendingDown className="w-3 h-3 text-city-red" />}
              <span className={`text-[11px] font-medium ${kpi.up ? 'text-city-green' : 'text-city-red'}`}>{kpi.trend}</span>
              <span className="text-[11px] text-gray-600 ml-1">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main SVG Line Chart */}
      <div className="bento-card p-6 bg-[#0A0A0A] border-[#1A1A1A] mb-5">
        <div className="flex justify-between items-center mb-6">
          <p className="text-[14px] font-semibold text-white capitalize">{activeTab} — 12-Month Trend</p>
          <p className="text-[11px] text-gray-500 uppercase tracking-widest">Annual Overview</p>
        </div>
        <div className="w-full h-48 relative">
          <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
            {/* Horizontal grid lines */}
            {[20, 40, 60, 80].map(y => (
              <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#111111" strokeWidth="0.5" />
            ))}
            {/* Area fill */}
            <path d={areaD} fill="rgba(255,255,255,0.04)" />
            {/* Spline */}
            <path d={pathD} fill="none" stroke="#FFFFFF" strokeWidth="1.2" className="transition-all duration-700" />
            {/* Data point dots */}
            {points.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="1.5" fill="#FFFFFF" className="hover:r-3 transition-all cursor-crosshair" />
            ))}
          </svg>
          <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[10px] text-gray-700">
            {months.map(m => <span key={m}>{m}</span>)}
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bento-card bg-[#0A0A0A] border-[#1A1A1A] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#171717] bg-[#050505]">
          <p className="text-[13px] font-semibold text-white">Monthly Breakdown</p>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-[#111]">
              {['Month', 'Value', 'Δ Change', 'Performance'].map(h => (
                <th key={h} className="px-5 py-3 text-[10px] uppercase tracking-widest text-gray-600 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#0D0D0D]">
            {data.map((v, i) => {
              const change = i > 0 ? v - data[i - 1] : 0;
              const pct = (v / maxVal) * 100;
              return (
                <tr key={i} className="hover:bg-[#111] transition-colors">
                  <td className="px-5 py-3 text-[13px] text-white font-medium">{months[i]}</td>
                  <td className="px-5 py-3 text-[13px] text-white font-mono">{v}</td>
                  <td className="px-5 py-3">
                    <span className={`text-[12px] font-medium ${change >= 0 ? 'text-city-green' : 'text-city-red'}`}>
                      {change >= 0 ? '+' : ''}{change}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="w-full max-w-[120px] h-1 bg-[#111] rounded-full overflow-hidden">
                      <div className="h-full bg-white rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Analytics;
