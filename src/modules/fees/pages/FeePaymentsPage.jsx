import React, { useState } from 'react';
import { 
  Search, Calendar, ArrowUpRight, ArrowDownLeft, 
  CheckCircle2, XCircle, Download, Filter 
} from 'lucide-react';

// --- MOCK DATA ---
const TRANSACTIONS = [
  { id: 'TXN-8821', student: 'John Doe', amount: 15000, date: '2024-10-25', method: 'Stripe', status: 'Success' },
  { id: 'TXN-8822', student: 'Sarah Smith', amount: 4500, date: '2024-10-24', method: 'Cash', status: 'Success' },
  { id: 'TXN-8823', student: 'Mike Ross', amount: 12000, date: '2024-10-24', method: 'Bank Transfer', status: 'Pending' },
  { id: 'TXN-8824', student: 'Rachel Green', amount: 4500, date: '2024-10-23', method: 'Card', status: 'Failed' },
];

const FeePaymentsListPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = TRANSACTIONS.filter(t => 
    (t.student.toLowerCase().includes(searchTerm.toLowerCase()) || t.id.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filter === 'All' || t.status === filter)
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 animate-in fade-in duration-500 font-sans">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Payment History</h1>
          <p className="text-slate-500 mt-1">Audit trail of all fee collections.</p>
        </div>
        <button className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-slate-200 hover:bg-slate-800 transition-all">
          <Download size={16} /> Export Ledger
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-2 items-center justify-between">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search transaction ID or student..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all"
          />
        </div>
        <div className="flex gap-2 p-1">
          {['All', 'Success', 'Pending', 'Failed'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${filter === f ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-200 text-[11px] uppercase text-slate-500 font-bold tracking-wider">
              <th className="px-6 py-4 pl-8">Transaction ID</th>
              <th className="px-6 py-4">Student</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Method</th>
              <th className="px-6 py-4 text-right pr-8">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((txn) => (
              <tr key={txn.id} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-6 py-4 pl-8 font-mono text-sm font-bold text-slate-600">{txn.id}</td>
                <td className="px-6 py-4 font-bold text-slate-900">{txn.student}</td>
                <td className="px-6 py-4 text-sm text-slate-500">{txn.date}</td>
                <td className="px-6 py-4 font-bold text-slate-900">₹{txn.amount.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{txn.method}</td>
                <td className="px-6 py-4 pr-8 text-right">
                  <StatusBadge status={txn.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

// Helper
const StatusBadge = ({ status }) => {
  const styles = {
    'Success': 'bg-emerald-50 text-emerald-700 border-emerald-100',
    'Pending': 'bg-amber-50 text-amber-700 border-amber-100',
    'Failed': 'bg-rose-50 text-rose-700 border-rose-100',
  };
  const icons = {
    'Success': <CheckCircle2 size={12} />,
    'Pending': <Clock size={12} />,
    'Failed': <XCircle size={12} />,
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${styles[status]} uppercase tracking-wide float-right`}>
      {icons[status]} {status}
    </span>
  );
};

export default FeePaymentsListPage;