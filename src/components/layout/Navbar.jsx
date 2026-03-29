import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutGrid, Navigation, CloudLightning, Zap,
  ShieldAlert, MessageSquare, LineChart, Users,
  Settings, ChevronRight, Activity, Radio
} from 'lucide-react';

const navItems = [
  { icon: LayoutGrid,    label: 'Overview',    path: '/',            sub: 'City Command' },
  { icon: Navigation,    label: 'Traffic',     path: '/traffic',     sub: 'Mobility & Transit' },
  { icon: CloudLightning,label: 'Environment', path: '/environment', sub: 'Atmospherics' },
  { icon: Zap,           label: 'Power Grid',  path: '/utilities',   sub: 'Load Balancing' },
  { icon: ShieldAlert,   label: 'Incidents',   path: '/incidents',   sub: 'Dispatch Queue', badge: '3' },
  { icon: MessageSquare, label: 'Feedback',    path: '/feedback',    sub: 'Citizen Reports' },
  { icon: LineChart,     label: 'Analytics',   path: '/analytics',   sub: 'Trend Analysis' },
  { icon: Users,         label: 'Access',      path: '/users',       sub: 'User Roles' },
  { icon: Settings,      label: 'Settings',    path: '/settings',    sub: 'Preferences' },
];

const Navbar = () => {
  const location = useLocation();
  const [time] = useState(() => new Date());

  return (
    <nav className="fixed left-0 top-0 bottom-0 w-20 lg:w-[240px] bg-[#000000] border-r border-[#111111] flex flex-col z-50 select-none">

      {/* Brand Header */}
      <div className="h-[64px] flex items-center border-b border-[#111111] px-4 lg:px-5 gap-3 flex-shrink-0">
        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
          <LayoutGrid className="w-4 h-4 text-black" />
        </div>
        <div className="hidden lg:flex flex-col justify-center">
          <span className="text-[14px] font-bold text-white tracking-tight leading-tight">UrbanPulse</span>
          <span className="text-[10px] text-[#404040] tracking-widest uppercase font-medium">Platform v6.0</span>
        </div>
      </div>

      {/* Live Status Strip */}
      <div className="hidden lg:flex items-center gap-2 px-5 py-3 border-b border-[#111111] bg-[#050505]">
        <div className="flex items-center gap-1.5 flex-1">
          <div className="w-1.5 h-1.5 rounded-full bg-city-green animate-pulse flex-shrink-0"></div>
          <span className="text-[11px] text-[#404040] font-medium">All Systems Operational</span>
        </div>
        <Radio className="w-3 h-3 text-[#2A2A2A]" />
      </div>

      {/* Nav Items */}
      <div className="flex-1 py-3 flex flex-col gap-0.5 px-2 lg:px-3 overflow-y-auto no-scrollbar">

        <div className="hidden lg:block px-2 pt-2 pb-1.5">
          <p className="text-[10px] font-bold text-[#2A2A2A] uppercase tracking-[0.15em]">Modules</p>
        </div>

        {navItems.map((item, idx) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={idx}
              to={item.path}
              className="group relative"
            >
              <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 cursor-pointer relative overflow-hidden
                ${isActive
                  ? 'bg-white'
                  : 'hover:bg-[#0D0D0D]'
                }`}
              >
                {/* Active indicator bar */}
                {isActive && (
                  <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-black rounded-r" />
                )}

                {/* Icon */}
                <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-150
                  ${isActive
                    ? 'bg-black'
                    : 'bg-[#0A0A0A] border border-[#1A1A1A] group-hover:border-[#2A2A2A]'
                  }`}
                >
                  <item.icon
                    className={`w-[15px] h-[15px] transition-colors duration-150 ${isActive ? 'text-white' : 'text-[#4A4A4A] group-hover:text-[#8A8A8A]'}`}
                    strokeWidth={isActive ? 2.5 : 1.8}
                  />
                </div>

                {/* Label + Sub */}
                <div className="hidden lg:flex flex-col flex-1 min-w-0">
                  <span className={`text-[13px] font-semibold leading-tight tracking-tight transition-colors duration-150
                    ${isActive ? 'text-black' : 'text-[#6A6A6A] group-hover:text-white'}`}>
                    {item.label}
                  </span>
                  <span className={`text-[10px] leading-tight transition-colors duration-150
                    ${isActive ? 'text-[#404040]' : 'text-[#2A2A2A] group-hover:text-[#404040]'}`}>
                    {item.sub}
                  </span>
                </div>

                {/* Badge */}
                {item.badge && (
                  <span className={`hidden lg:flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold flex-shrink-0
                    ${isActive ? 'bg-city-red text-white' : 'bg-city-red/20 text-city-red border border-city-red/30'}`}>
                    {item.badge}
                  </span>
                )}

                {/* Hover chevron (hidden on active) */}
                {!isActive && (
                  <ChevronRight className="hidden lg:block w-3 h-3 text-[#1A1A1A] group-hover:text-[#3A3A3A] flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                )}
              </div>
            </NavLink>
          );
        })}
      </div>

      {/* Divider */}
      <div className="mx-3 h-px bg-[#111111]" />

      {/* System Metrics Strip (hidden on mobile) */}
      <div className="hidden lg:flex flex-col gap-2 px-5 py-4 bg-[#000000]">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-[#2A2A2A]" />
            <span className="text-[10px] text-[#2A2A2A] font-medium uppercase tracking-widest">Sys Load</span>
          </div>
          <span className="text-[10px] text-[#4A4A4A] font-mono">42%</span>
        </div>
        <div className="w-full h-px bg-[#0A0A0A] overflow-hidden rounded-full">
          <div className="h-full bg-[#2A2A2A] w-[42%]" />
        </div>
      </div>

      {/* User Footer */}
      <div className="p-3 border-t border-[#111111] flex items-center gap-3 flex-shrink-0">
        <div className="relative flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-[#0A0A0A] border border-[#1A1A1A] flex items-center justify-center">
            <span className="text-[11px] font-bold text-white">MK</span>
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-city-green border-2 border-black" />
        </div>
        <div className="hidden lg:flex flex-col flex-1 min-w-0">
          <p className="text-[13px] font-semibold text-white leading-tight truncate">M. Kael</p>
          <p className="text-[11px] text-[#3A3A3A] leading-tight">Super Admin</p>
        </div>
        <button className="hidden lg:flex w-7 h-7 rounded-lg border border-[#1A1A1A] items-center justify-center bg-[#050505] hover:bg-[#111] hover:border-[#2A2A2A] transition-colors flex-shrink-0">
          <Settings className="w-3.5 h-3.5 text-[#3A3A3A]" />
        </button>
      </div>

    </nav>
  );
};

export default Navbar;
