import React, { useState, useEffect } from 'react';
import { ShieldAlert, MapPin, Clock, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

const initialIncidents = [
  { id: 'INC-2401', type: 'Infrastructure Failure', location: 'Bridge Sub-Sector B', severity: 'critical', elapsed: 14, teams: 'Fire, EMS', status: 'active' },
  { id: 'INC-2402', type: 'Traffic Collision', location: 'I-42 / 7th Ave', severity: 'warning', elapsed: 28, teams: 'Police, Tow', status: 'active' },
  { id: 'INC-2403', type: 'Utility Outage', location: 'Port Authority Node', severity: 'critical', elapsed: 41, teams: 'Grid Eng', status: 'active' },
  { id: 'INC-2404', type: 'Public Disturbance', location: 'Downtown Core Square', severity: 'alert', elapsed: 62, teams: 'Police', status: 'resolving' },
  { id: 'INC-2405', type: 'Bio-Hazard Alert', location: 'Industrial Park C', severity: 'warning', elapsed: 124, teams: 'Hazmat', status: 'resolving' },
  { id: 'INC-2406', type: 'Sensor Disconnect', location: 'Residential East Array', severity: 'alert', elapsed: 187, teams: 'IT Sys', status: 'resolved' },
];

const Incidents = () => {
  const [incidents, setIncidents] = useState(initialIncidents);
  const [elapsed, setElapsed] = useState(initialIncidents.map(i => i.elapsed));

  useEffect(() => {
    const t = setInterval(() => {
      setElapsed(prev => prev.map(e => e + 1));
    }, 60000);
    return () => clearInterval(t);
  }, []);

  const fmt = (mins) => mins < 60 ? `${mins}m ago` : `${Math.floor(mins / 60)}h ${mins % 60}m ago`;

  const statusColor = {
    critical: 'text-city-red',
    warning: 'text-city-amber',
    alert: 'text-gray-400'
  };
  const statusBg = {
    critical: 'bg-city-red',
    warning: 'bg-city-amber',
    alert: 'bg-gray-600'
  };

  return (
    <div className="flex flex-col w-full font-sans text-white max-w-7xl mx-auto animate-in">
      <div className="flex justify-between items-end mb-8 border-b border-[#171717] pb-5 pt-2">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-city-red rounded-lg flex items-center justify-center flex-shrink-0">
            <ShieldAlert className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight mb-0.5">Incident Command</h1>
            <p className="text-[13px] text-gray-500">Police, Fire, EMS and infrastructure dispatch tracking</p>
          </div>
        </div>
        <button className="btn-primary bg-white text-black text-[13px] font-semibold px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">
          + New Dispatch
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Active', value: 24, color: 'text-white', icon: AlertTriangle },
          { label: 'Critical', value: 2, color: 'text-city-red', icon: XCircle },
          { label: 'Resolving', value: 8, color: 'text-city-amber', icon: Clock },
          { label: 'Resolved Today', value: 14, color: 'text-city-green', icon: CheckCircle },
        ].map((kpi, i) => (
          <div key={i} className="bento-card p-5 bg-[#0A0A0A] border-[#1A1A1A]">
            <div className="flex justify-between items-start mb-3">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">{kpi.label}</p>
              <kpi.icon className={`w-3.5 h-3.5 ${kpi.color}`} />
            </div>
            <p className={`text-3xl font-bold ${kpi.color}`}>{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Incident Feed */}
      <div className="bento-card bg-[#0A0A0A] border-[#1A1A1A] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#171717] bg-[#050505] flex justify-between items-center">
          <p className="text-[13px] font-semibold text-white">Live Incident Feed</p>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-city-red animate-pulse" />
            <span className="text-[10px] text-gray-500 uppercase tracking-widest">Live</span>
          </div>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-[#111]">
              <th className="px-5 py-3 text-[10px] uppercase tracking-widest text-gray-600 font-medium">ID</th>
              <th className="px-5 py-3 text-[10px] uppercase tracking-widest text-gray-600 font-medium">Type</th>
              <th className="px-5 py-3 text-[10px] uppercase tracking-widest text-gray-600 font-medium hidden md:table-cell">Location</th>
              <th className="px-5 py-3 text-[10px] uppercase tracking-widest text-gray-600 font-medium hidden lg:table-cell">Status</th>
              <th className="px-5 py-3 text-[10px] uppercase tracking-widest text-gray-600 font-medium text-right">Time</th>
              <th className="px-5 py-3 text-[10px] uppercase tracking-widest text-gray-600 font-medium text-right">Units</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#0D0D0D]">
            {incidents.map((inc, i) => (
              <tr key={inc.id} className="hover:bg-[#111] transition-colors cursor-pointer group">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${statusBg[inc.severity]} ${inc.status === 'active' ? 'animate-pulse' : ''}`} />
                    <span className="text-[12px] font-mono text-gray-400">{inc.id}</span>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <span className={`text-[13px] font-medium ${statusColor[inc.severity]}`}>{inc.type}</span>
                </td>
                <td className="px-5 py-4 hidden md:table-cell">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-gray-600" />
                    <span className="text-[12px] text-gray-400">{inc.location}</span>
                  </div>
                </td>
                <td className="px-5 py-4 hidden lg:table-cell">
                  <span className={`text-[10px] uppercase tracking-widest font-bold border px-2 py-0.5 rounded ${
                    inc.status === 'active' ? 'border-city-red/40 text-city-red bg-city-red/5' :
                    inc.status === 'resolving' ? 'border-city-amber/40 text-city-amber bg-city-amber/5' :
                    'border-city-green/40 text-city-green bg-city-green/5'
                  }`}>{inc.status}</span>
                </td>
                <td className="px-5 py-4 text-right">
                  <span className="text-[11px] text-gray-600 font-mono">{fmt(elapsed[i])}</span>
                </td>
                <td className="px-5 py-4 text-right">
                  <span className="text-[11px] text-white font-medium bg-[#111] border border-[#1A1A1A] px-2 py-0.5 rounded">{inc.teams}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Incidents;
