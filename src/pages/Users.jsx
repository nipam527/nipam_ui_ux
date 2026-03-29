import React, { useState } from 'react';
import { Users, Shield, Clock, Search, MoreHorizontal } from 'lucide-react';

const usersData = [
  { id: 'USR-001', name: 'M. Kael', email: 'mkael@urbanpulse.gov', role: 'Super Admin', dept: 'Command', status: 'online', last: 'Now' },
  { id: 'USR-002', name: 'Dr. Priya N.', email: 'priya.n@urbanpulse.gov', role: 'Environment', dept: 'BioSensors', status: 'online', last: '4m ago' },
  { id: 'USR-003', name: 'Col. Hayes', email: 'c.hayes@urbanpulse.gov', role: 'Incident Lead', dept: 'Crisis Mgmt', status: 'online', last: '11m ago' },
  { id: 'USR-004', name: 'A. Vasquez', email: 'a.vasquez@urbanpulse.gov', role: 'Traffic Ops', dept: 'Mobility', status: 'away', last: '38m ago' },
  { id: 'USR-005', name: 'J. Thornton', email: 'j.thornton@urbanpulse.gov', role: 'Grid Engineer', dept: 'Power Grid', status: 'offline', last: '2h ago' },
  { id: 'USR-006', name: 'S. Okonkwo', email: 's.okonkwo@urbanpulse.gov', role: 'Analyst', dept: 'Analytics', status: 'online', last: '7m ago' },
];

const UserAccess = () => {
  const [search, setSearch] = useState('');
  const filtered = usersData.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.role.toLowerCase().includes(search.toLowerCase()));

  const statusColor = { online: 'bg-city-green', away: 'bg-city-amber', offline: 'bg-[#262626]' };

  return (
    <div className="flex flex-col w-full font-sans text-white max-w-7xl mx-auto animate-in">
      <div className="flex justify-between items-end mb-8 border-b border-[#171717] pb-5 pt-2">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-[#262626] rounded-lg flex items-center justify-center flex-shrink-0">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight mb-0.5">Access Management</h1>
            <p className="text-[13px] text-gray-500">Platform users, roles and authentication</p>
          </div>
        </div>
        <button className="btn-primary bg-white text-black text-[13px] font-semibold px-4 py-2 rounded-lg">Invite User</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Users', value: '24', icon: Users },
          { label: 'Active Now', value: '4', icon: Clock },
          { label: 'Admin Users', value: '3', icon: Shield },
        ].map((s, i) => (
          <div key={i} className="bento-card p-5 bg-[#0A0A0A] border-[#1A1A1A] flex items-center justify-between">
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">{s.label}</p>
              <p className="text-3xl font-bold text-white">{s.value}</p>
            </div>
            <s.icon className="w-5 h-5 text-gray-700" />
          </div>
        ))}
      </div>

      {/* Search + Table */}
      <div className="bento-card bg-[#0A0A0A] border-[#1A1A1A] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#171717] bg-[#050505] flex items-center gap-3">
          <Search className="w-4 h-4 text-gray-600" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search users or roles..."
            className="flex-1 bg-transparent text-[13px] text-white placeholder-gray-600 outline-none"
          />
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-[#111]">
              {['User', 'Role', 'Department', 'Status', 'Last Seen', ''].map(h => (
                <th key={h} className="px-5 py-3 text-[10px] uppercase tracking-widest text-gray-600 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#0D0D0D]">
            {filtered.map(user => (
              <tr key={user.id} className="hover:bg-[#111] transition-colors cursor-pointer group">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#1A1A1A] border border-[#262626] flex items-center justify-center flex-shrink-0">
                      <span className="text-[10px] font-bold text-white">{user.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-[13px] text-white font-medium">{user.name}</p>
                      <p className="text-[11px] text-gray-600">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-[12px] text-gray-300">{user.role}</td>
                <td className="px-5 py-4 text-[12px] text-gray-500">{user.dept}</td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${statusColor[user.status]}`} />
                    <span className="text-[12px] text-gray-400 capitalize">{user.status}</span>
                  </div>
                </td>
                <td className="px-5 py-4 text-[12px] text-gray-600 font-mono">{user.last}</td>
                <td className="px-5 py-4">
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="w-4 h-4 text-gray-500 hover:text-white" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserAccess;
