import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, ThumbsDown, Star, ChevronRight } from 'lucide-react';

const feedbackItems = [
  { id: 'FB-001', user: 'Citizen #4821', type: 'complaint', category: 'Roads', rating: 2, message: 'Pothole on 5th Avenue near the subway entrance remains unfixed for 3 weeks.', time: '2m ago', status: 'open' },
  { id: 'FB-002', user: 'Citizen #2093', type: 'praise', category: 'Transit', rating: 5, message: 'Metro line B3 has been remarkably on-time this month. Excellent service.', time: '14m ago', status: 'acknowledged' },
  { id: 'FB-003', user: 'Citizen #8871', type: 'complaint', category: 'Environment', rating: 1, message: 'Garbage not collected in Block C residentials for 5 days. Air quality deteriorating.', time: '31m ago', status: 'open' },
  { id: 'FB-004', user: 'Citizen #3301', type: 'suggestion', category: 'Safety', rating: 3, message: 'Request additional CCTV coverage in Sector 7 parking lots.', time: '1h ago', status: 'in-review' },
  { id: 'FB-005', user: 'Citizen #5512', type: 'praise', category: 'Emergency', rating: 5, message: 'Fire department response was extremely fast during last week incident.', time: '2h ago', status: 'closed' },
];

const Feedback = () => {
  const [selected, setSelected] = useState(null);

  const typeColor = { complaint: '#EF4444', praise: '#10B981', suggestion: '#F59E0B' };

  return (
    <div className="flex flex-col w-full font-sans text-white max-w-7xl mx-auto animate-in">
      <div className="flex justify-between items-end mb-8 border-b border-[#171717] pb-5 pt-2">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-[#262626] rounded-lg flex items-center justify-center flex-shrink-0">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight mb-0.5">Citizen Feedback</h1>
            <p className="text-[13px] text-gray-500">Civic engagement, complaints and service requests</p>
          </div>
        </div>
        <span className="text-[12px] font-medium bg-white text-black px-3 py-1.5 rounded-lg">Export Report</span>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Open', value: 12, icon: MessageSquare, color: 'text-white' },
          { label: 'Complaints', value: 8, icon: ThumbsDown, color: 'text-city-red' },
          { label: 'Praise', value: 23, icon: ThumbsUp, color: 'text-city-green' },
          { label: 'Avg Rating', value: '4.1', icon: Star, color: 'text-city-amber' },
        ].map((s, i) => (
          <div key={i} className="bento-card p-5 bg-[#0A0A0A] border-[#1A1A1A] flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">{s.label}</p>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Feed */}
      <div className="flex flex-col gap-3">
        {feedbackItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelected(selected === item.id ? null : item.id)}
            className="bento-card p-5 bg-[#0A0A0A] border-[#1A1A1A] cursor-pointer hover:border-white/15 transition-all"
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ background: typeColor[item.type] }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-2">
                    <span className="text-[12px] text-gray-500 font-mono">{item.id}</span>
                    <span className="text-[11px] border rounded px-1.5 py-0.5 font-medium uppercase tracking-widest"
                      style={{ color: typeColor[item.type], borderColor: `${typeColor[item.type]}40`, background: `${typeColor[item.type]}10` }}>
                      {item.type}
                    </span>
                    <span className="text-[11px] text-gray-600 bg-[#111] border border-[#1A1A1A] px-1.5 py-0.5 rounded">{item.category}</span>
                  </div>
                  <p className="text-[13px] text-gray-300 leading-relaxed">{item.message}</p>
                  {selected === item.id && (
                    <div className="mt-3 pt-3 border-t border-[#1A1A1A] flex flex-wrap gap-2">
                      <button className="text-[11px] bg-white text-black px-3 py-1.5 rounded-md font-medium hover:bg-gray-200 transition-colors">Acknowledge</button>
                      <button className="text-[11px] border border-[#1A1A1A] text-gray-400 px-3 py-1.5 rounded-md hover:text-white hover:border-white/30 transition-colors">Mark In-Review</button>
                      <button className="text-[11px] border border-city-green/30 text-city-green px-3 py-1.5 rounded-md hover:bg-city-green/10 transition-colors">Resolve</button>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-col items-end gap-2 flex-shrink-0">
                <span className={`text-[10px] uppercase tracking-widest font-bold ${
                  item.status === 'open' ? 'text-city-red' : item.status === 'in-review' ? 'text-city-amber' :
                  item.status === 'acknowledged' ? 'text-white' : 'text-gray-600'
                }`}>{item.status}</span>
                <span className="text-[11px] text-gray-600">{item.time}</span>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-2.5 h-2.5 ${i < item.rating ? 'text-city-amber' : 'text-gray-700'}`} fill={i < item.rating ? '#F59E0B' : 'none'} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feedback;
