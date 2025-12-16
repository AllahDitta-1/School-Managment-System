// src/modules/fees/components/InvoiceDrawer.jsx

import React, { useState } from 'react';
import { 
  X, User, Calendar, FileText, Plus, Trash2, ArrowRight 
} from 'lucide-react';

const InvoiceDrawer = ({ isOpen, onClose, onSubmit, formatMoney }) => {
  // Default state has one item
  const [items, setItems] = useState([{ id: 1, desc: "Tuition Fee", amount: "" }]);
  const [studentId, setStudentId] = useState("");
  const [title, setTitle] = useState(""); // Renamed from 'month' to 'title' for clarity
  const [dueDate, setDueDate] = useState("");

  const totalAmount = items.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const addItem = () => setItems([...items, { id: Date.now(), desc: "", amount: "" }]);
  
  const removeItem = (id) => {
    if(items.length > 1) {
      setItems(items.filter((i) => i.id !== id));
    }
  };
  
  const handleItemChange = (id, field, value) => {
    setItems(items.map((i) => (i.id === id ? { ...i, [field]: value } : i)));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!studentId || !title || !dueDate || totalAmount === 0) return;
    
    // 👇 THIS IS THE IMPORTANT PART
    // We pass 'lineItems' explicitly
    onSubmit({
      studentId,
      month: title, // We allow 'month' to act as the Title/Description for the main table
      amount: totalAmount,
      dueDate,
      lineItems: items, // Passing the full array of items
    });
    
    // Reset form
    setItems([{ id: 1, desc: "Tuition Fee", amount: "" }]);
    setStudentId("");
    setTitle("");
    setDueDate("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl bg-white h-full shadow-2xl overflow-y-auto flex flex-col animate-in slide-in-from-right duration-300">
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <h2 className="text-xl font-bold text-slate-900">Generate Invoice</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100"><X size={20} /></button>
        </div>

        <div className="flex-1 p-8 space-y-8">
          <div className="grid grid-cols-2 gap-6">
            <InputGroup label="Student ID" icon={User}>
              <input type="number" required value={studentId} onChange={(e) => setStudentId(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900" placeholder="2024001" />
            </InputGroup>
            <InputGroup label="Due Date" icon={Calendar}>
              <input type="date" required value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900" />
            </InputGroup>
            <div className="col-span-2">
              <InputGroup label="Invoice Title (e.g. October Fees)" icon={FileText}>
                <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900" placeholder="e.g. October 2024 Term Fees" />
              </InputGroup>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-end mb-3">
              <label className="text-xs font-bold text-slate-500 uppercase">Fee Breakdown</label>
              <button type="button" onClick={addItem} className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1"><Plus size={14} /> Add Item</button>
            </div>
            <div className="space-y-3">
              {items.map((item, index) => (
                <div key={item.id} className="flex gap-3 items-center">
                  <span className="w-8 h-8 flex items-center justify-center bg-slate-100 rounded-lg text-xs font-bold text-slate-400">{index + 1}</span>
                  <input type="text" placeholder="Description (e.g. Bus Fee)" value={item.desc} onChange={(e) => handleItemChange(item.id, "desc", e.target.value)} className="flex-1 py-2.5 px-3 bg-white border border-slate-200 rounded-lg text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                  <div className="relative w-32">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">Rs</span>
                    <input type="number" placeholder="0" value={item.amount} onChange={(e) => handleItemChange(item.id, "amount", e.target.value)} className="w-full py-2.5 pl-6 pr-3 bg-white border border-slate-200 rounded-lg text-sm text-right font-mono focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                  </div>
                  <button type="button" onClick={() => removeItem(item.id)} className="p-2 text-slate-300 hover:text-red-500"><Trash2 size={16} /></button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 flex justify-between items-center">
             <span className="text-sm font-medium text-slate-500">Total Payable Amount</span>
             <span className="text-3xl font-bold text-slate-900 tracking-tight">{formatMoney(totalAmount)}</span>
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 bg-white sticky bottom-0 z-10 flex gap-4">
          <button onClick={onClose} className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50">Cancel</button>
          <button onClick={handleSubmit} className="flex-1 py-3 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 flex items-center justify-center gap-2">Confirm & Generate <ArrowRight size={18} /></button>
        </div>
      </div>
    </div>
  );
};

const InputGroup = ({ label, icon: Icon, children }) => (
  <div className="space-y-1.5">
    <label className="block text-xs font-bold text-slate-500 uppercase ml-1">{label}</label>
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">{Icon && <Icon size={18} />}</div>
      {children}
    </div>
  </div>
);

export default InvoiceDrawer;