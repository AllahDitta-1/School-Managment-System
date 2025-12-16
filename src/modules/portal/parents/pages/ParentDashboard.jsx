import React, { useState, useEffect } from 'react';
import { Users, CreditCard, Activity } from 'lucide-react';
import DashboardNoticeList from '../../../teachers/notices/components/DashboardNoticeList';
// import httpClient from '../../../../api/httpClient'; // Uncomment for PHP

const ParentDashboard = () => {
  const [stats, setStats] = useState({ children: 0, fees: 0, attendance: 'N/A' });

  // --- PHP BACKEND INTEGRATION ---
  useEffect(() => {
    // 1. Create API: /api/parent/get_dashboard_stats.php
    // 2. Logic: Count children linked to parent_id, Sum unpaid invoices.
    /*
    const fetchStats = async () => {
      try {
        const res = await httpClient.get('/parent/get_dashboard_stats.php');
        setStats(res.data);
      } catch (err) { console.error(err); }
    };
    fetchStats();
    */
   
   // Mock Data
   setStats({ children: 2, fees: 0, attendance: '95%' });
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-8 text-white shadow-xl">
        <h1 className="text-3xl font-bold mb-2">Parent Portal</h1>
        <p className="text-emerald-100">Monitor your children's progress and school updates.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Stats */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
               <Users className="text-blue-500 mb-2" />
               <h3 className="text-2xl font-bold">{stats.children}</h3>
               <p className="text-xs text-slate-500 uppercase font-bold">Children</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
               <CreditCard className="text-orange-500 mb-2" />
               <h3 className="text-2xl font-bold">${stats.fees}</h3>
               <p className="text-xs text-slate-500 uppercase font-bold">Pending Fees</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
               <Activity className="text-emerald-500 mb-2" />
               <h3 className="text-2xl font-bold">{stats.attendance}</h3>
               <p className="text-xs text-slate-500 uppercase font-bold">Avg Attendance</p>
            </div>
          </div>
        </div>

        {/* Right Column: Notices Widget */}
        <div className="lg:col-span-1">
          <DashboardNoticeList role="parent" />
        </div>

      </div>
    </div>
  );
};

export default ParentDashboard;