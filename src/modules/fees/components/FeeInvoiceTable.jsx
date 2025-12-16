import React, { useState } from "react";
import {
  Search,
  Receipt,
  CheckCircle2,
  Clock,
  X,
  Printer,
  Trash2,
} from "lucide-react";
import Badge from "../../../components/ui/Badge"; 
import Checkbox from "../../../components/ui/Checkbox";

const FeeInvoiceTable = ({ 
  invoices = [], 
  formatMoney, 
  formatDate, 
  onToggleStatus, 
  onPrint, 
  selectedIds,
  onSelectionChange,
  onBulkDelete,
  onBulkPrint
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Filtering
  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch =
      inv.studentId.toString().includes(searchTerm) ||
      inv.month.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || inv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Select All Logic
  const isAllSelected = filteredInvoices.length > 0 && selectedIds.length === filteredInvoices.length;
  const isIndeterminate = selectedIds.length > 0 && selectedIds.length < filteredInvoices.length;

  const handleSelectAll = () => {
    if (isAllSelected) {
      onSelectionChange([]);
    } else {
      const allIds = filteredInvoices.map((inv) => inv.id);
      onSelectionChange(allIds);
    }
  };

  const handleSelectRow = (id) => {
    if (selectedIds.includes(id)) {
      onSelectionChange(selectedIds.filter((itemId) => itemId !== id));
    } else {
      onSelectionChange([...selectedIds, id]);
    }
  };

  return (
    <div className="space-y-4 print:hidden">
      
      {/* BULK ACTIONS */}
      {selectedIds.length > 0 && (
        <div className="bg-indigo-50 border border-indigo-100 p-3 rounded-xl flex items-center justify-between animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-100 text-indigo-700 font-bold px-3 py-1 rounded-lg text-sm">
              {selectedIds.length} Selected
            </div>
            <span className="text-indigo-900 text-sm font-medium">Apply bulk actions</span>
          </div>
          <div className="flex gap-2">
            <button onClick={onBulkPrint} className="flex items-center gap-2 px-3 py-1.5 bg-white text-xs font-bold border border-indigo-200 rounded-lg text-indigo-600 hover:bg-indigo-100">
              <Printer size={14} /> Print Selected
            </button>
            <button onClick={onBulkDelete} className="flex items-center gap-2 px-3 py-1.5 bg-white text-xs font-bold border border-red-200 rounded-lg text-red-600 hover:bg-red-50">
              <Trash2 size={14} /> Delete
            </button>
          </div>
        </div>
      )}

      {/* SEARCH */}
      <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-96 group">
          <Search size={18} className="absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2.5 border-none rounded-lg bg-slate-50 text-slate-900 text-sm font-medium focus:ring-0"
          />
        </div>
        <div className="flex items-center gap-2 bg-slate-100/80 p-1 rounded-lg">
          {["all", "Paid", "Unpaid"].map((filter) => (
            <button key={filter} onClick={() => setStatusFilter(filter)} className={`flex-1 md:flex-none px-4 py-1.5 text-xs font-bold rounded-md capitalize transition-all ${statusFilter === filter ? "bg-white shadow-sm text-slate-900" : "text-slate-500"}`}>
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50/50 text-slate-500 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 w-12"><Checkbox checked={isAllSelected} indeterminate={isIndeterminate} onChange={handleSelectAll} /></th>
                <th className="px-6 py-4">Invoice Details</th>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Timeline</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredInvoices.length > 0 ? (
                filteredInvoices.map((inv) => (
                  <tr key={inv.id} className={`group transition-colors ${selectedIds.includes(inv.id) ? 'bg-indigo-50/40' : 'hover:bg-slate-50/80'}`}>
                    <td className="px-6 py-4"><Checkbox checked={selectedIds.includes(inv.id)} onChange={() => handleSelectRow(inv.id)} /></td>
                    
                    {/* Clean Invoice Details (Removed Badges) */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-slate-100 text-slate-500 border border-slate-200">
                          <Receipt size={18} />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{inv.month}</p>
                          <p className="text-xs text-slate-500 font-mono">#{inv.id}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4"><span className="text-slate-700 font-medium">ID: {inv.studentId}</span></td>
                    <td className="px-6 py-4 font-bold text-slate-900">{formatMoney(inv.amount)}</td>
                    <td className="px-6 py-4">
                      <div onClick={() => onToggleStatus(inv.id, inv.status)} className="cursor-pointer">
                        <Badge variant={inv.status === 'Paid' ? 'success' : 'warning'} icon={inv.status === 'Paid' ? CheckCircle2 : Clock}>{inv.status}</Badge>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500">Due: <span className="font-medium text-slate-700">{formatDate(inv.dueDate)}</span></td>
                    
                    {/* ACTIONS */}
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => onToggleStatus(inv.id, inv.status)} className="p-2 rounded-md border bg-white border-slate-200 text-slate-400 hover:text-indigo-600">
                          {inv.status === "Paid" ? <X size={16} /> : <CheckCircle2 size={16} />}
                        </button>
                        
                        <button 
                          onClick={() => onPrint(inv)} 
                          className="p-2 rounded-md bg-white border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors shadow-sm"
                        >
                          <Printer size={16} />
                        </button>

                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={7} className="py-12 text-center text-slate-500">No invoices found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FeeInvoiceTable;