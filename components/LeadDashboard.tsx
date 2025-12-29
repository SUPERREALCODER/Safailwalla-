
import React, { useState } from 'react';
import { Lead, ServiceCategory } from '../types';

const MOCK_LEADS: Lead[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', phone: '+91 9876543210', serviceType: 'Deep Cleaning', category: ServiceCategory.HOME, status: 'new', score: 45, createdAt: '2023-10-24T10:00:00Z' },
  { id: '2', name: 'Global Tech Corp', email: 'admin@globaltech.com', phone: '+91 9123456789', serviceType: 'Office Sanitation', category: ServiceCategory.CORPORATE, status: 'new', score: 92, createdAt: '2023-10-24T11:30:00Z' },
  { id: '3', name: 'Aman Sharma', email: 'aman@test.com', phone: '+91 8888888888', serviceType: 'Pest Control', category: ServiceCategory.HOME, status: 'contacted', score: 30, createdAt: '2023-10-23T15:20:00Z' },
  { id: '4', name: 'HDFC Bank Regional Office', email: 'ops@hdfc.com', phone: '+91 7777777777', serviceType: 'Facade Cleaning', category: ServiceCategory.CORPORATE, status: 'contracted', score: 88, createdAt: '2023-10-22T09:00:00Z' },
];

const LeadDashboard: React.FC = () => {
  const [leads] = useState<Lead[]>(MOCK_LEADS);

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Internal Sales Funnel</h2>
        <div className="flex space-x-2">
          <button className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg text-sm font-semibold">All Leads</button>
          <button className="text-slate-500 px-4 py-2 rounded-lg text-sm font-semibold">Corporate Only</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-600 text-white p-4 rounded-2xl">
          <p className="text-blue-100 text-xs font-semibold uppercase">Total Pipeline</p>
          <h4 className="text-2xl font-bold">₹12.4L</h4>
        </div>
        <div className="bg-slate-800 text-white p-4 rounded-2xl">
          <p className="text-slate-400 text-xs font-semibold uppercase">Corporate Leads</p>
          <h4 className="text-2xl font-bold">18 Active</h4>
        </div>
        <div className="bg-green-600 text-white p-4 rounded-2xl">
          <p className="text-green-100 text-xs font-semibold uppercase">Conversion Rate</p>
          <h4 className="text-2xl font-bold">24.5%</h4>
        </div>
        <div className="bg-orange-500 text-white p-4 rounded-2xl">
          <p className="text-orange-100 text-xs font-semibold uppercase">Lead Accuracy</p>
          <h4 className="text-2xl font-bold">High</h4>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-100 text-slate-400 text-sm font-semibold">
              <th className="pb-4 font-semibold">Client/Company</th>
              <th className="pb-4 font-semibold">Lead Score</th>
              <th className="pb-4 font-semibold">Category</th>
              <th className="pb-4 font-semibold">Service</th>
              <th className="pb-4 font-semibold">Status</th>
              <th className="pb-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map(lead => (
              <tr key={lead.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="py-4">
                  <div className="font-bold text-slate-800">{lead.name}</div>
                  <div className="text-xs text-slate-400">{lead.phone}</div>
                </td>
                <td className="py-4">
                  <div className={`w-12 text-center py-1 rounded-full text-xs font-bold ${
                    lead.score > 80 ? 'bg-green-100 text-green-700' : 
                    lead.score > 50 ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {lead.score}%
                  </div>
                </td>
                <td className="py-4">
                   <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${
                     lead.category === ServiceCategory.CORPORATE ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                   }`}>
                     {lead.category}
                   </span>
                </td>
                <td className="py-4 text-sm text-slate-600">{lead.serviceType}</td>
                <td className="py-4">
                  <span className="text-xs font-medium text-slate-500 capitalize">{lead.status}</span>
                </td>
                <td className="py-4 text-right">
                  <button className="text-blue-600 hover:text-blue-800 font-bold text-sm">Action</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeadDashboard;
