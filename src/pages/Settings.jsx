import React, { useState } from 'react';
import { Settings, Bell, Shield, Globe, Moon, ToggleLeft, ToggleRight, ChevronRight } from 'lucide-react';

const Toggle = ({ value, onChange }) => (
  <button onClick={() => onChange(!value)} className="transition-colors">
    {value
      ? <ToggleRight className="w-8 h-8 text-white" />
      : <ToggleLeft className="w-8 h-8 text-gray-600" />}
  </button>
);

const SettingsPage = () => {
  const [settings, setSettings] = useState({
    liveAlerts: true, emailDigest: false, criticalOnly: true,
    publicApi: false, darkMode: true, auditLog: true,
  });

  const toggle = (key) => setSettings(prev => ({ ...prev, [key]: !prev[key] }));

  const sections = [
    {
      title: 'Notifications', icon: Bell,
      items: [
        { key: 'liveAlerts', label: 'Live Incident Alerts', desc: 'Receive real-time push notifications for all incidents.' },
        { key: 'emailDigest', label: 'Daily Email Digest', desc: 'Summary of all events delivered to your inbox at 06:00.' },
        { key: 'criticalOnly', label: 'Critical Priority Only', desc: 'Filter alerts to severity level Critical and above.' },
      ]
    },
    {
      title: 'Security & Access', icon: Shield,
      items: [
        { key: 'auditLog', label: 'Audit Logging', desc: 'Record all admin actions for compliance and review.' },
        { key: 'publicApi', label: 'Public API Access', desc: 'Expose read-only endpoints for external integrations.' },
      ]
    },
    {
      title: 'System', icon: Globe,
      items: [
        { key: 'darkMode', label: 'Dark Mode', desc: 'Platform rendered in dark theme (recommended).' },
      ]
    },
  ];

  return (
    <div className="flex flex-col w-full font-sans text-white max-w-4xl mx-auto animate-in">
      <div className="flex justify-between items-end mb-8 border-b border-[#171717] pb-5 pt-2">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-[#111] border border-[#1A1A1A] rounded-lg flex items-center justify-center flex-shrink-0">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight mb-0.5">Platform Settings</h1>
            <p className="text-[13px] text-gray-500">Notifications, security and system preferences</p>
          </div>
        </div>
        <button className="btn-primary bg-white text-black text-[13px] font-semibold px-4 py-2 rounded-lg">Save Changes</button>
      </div>

      <div className="flex flex-col gap-4">
        {sections.map((section, i) => (
          <div key={i} className="bento-card bg-[#0A0A0A] border-[#1A1A1A] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#171717] bg-[#050505] flex items-center gap-2">
              <section.icon className="w-4 h-4 text-gray-500" />
              <p className="text-[13px] font-semibold text-white">{section.title}</p>
            </div>
            <div className="divide-y divide-[#0D0D0D]">
              {section.items.map(item => (
                <div key={item.key} className="flex items-center justify-between px-5 py-5 hover:bg-[#111] transition-colors">
                  <div className="flex-1 mr-8">
                    <p className="text-[14px] text-white font-medium mb-0.5">{item.label}</p>
                    <p className="text-[12px] text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                  <Toggle value={settings[item.key]} onChange={() => toggle(item.key)} />
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Info Row */}
        <div className="bento-card bg-[#0A0A0A] border-[#1A1A1A] px-5 py-4 flex items-center justify-between">
          <div>
            <p className="text-[13px] font-medium text-white">UrbanPulse Platform</p>
            <p className="text-[11px] text-gray-600 mt-0.5">Version 6.0.4 — Build 20240329</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-city-green border border-city-green/30 bg-city-green/5 px-2 py-0.5 rounded">Up to Date</span>
            <ChevronRight className="w-4 h-4 text-gray-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
