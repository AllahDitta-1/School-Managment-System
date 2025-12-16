import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Send, Users, Bell, 
  Calendar, AlertTriangle, CheckCircle2, X 
} from 'lucide-react';

const NoticeCreatePage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    priority: 'Normal', // Normal, High, Critical
    audience: [] // Students, Teachers, Parents
  });

  // --- HANDLERS ---
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleAudience = (group) => {
    setFormData(prev => ({
      ...prev,
      audience: prev.audience.includes(group)
        ? prev.audience.filter(g => g !== group)
        : [...prev, group]
    }));
  };

  const setPriority = (level) => {
    setFormData({ ...formData, priority: level });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.audience.length === 0) {
      alert("Please select at least one target audience.");
      return;
    }

    setLoading(true);
    
    // Simulate API Call
    setTimeout(() => {
      setLoading(false);
      navigate('/teachers'); // Redirect back to list
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 animate-in fade-in duration-500 font-sans">
      
      {/* 1. Header */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 rounded-full bg-white border border-slate-200 hover:bg-slate-50 transition-colors text-slate-500"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">New Announcement</h1>
          <p className="text-sm text-slate-500">Create and broadcast a notice to the school.</p>
        </div>
      </div>

      {/* 2. Main Form Card */}
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden">
        
        <div className="p-8 space-y-8">
          
          {/* Title Input */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Subject / Title</label>
            <input 
              type="text" 
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. School Closed Due to Heavy Rain"
              className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl text-lg font-bold text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Message Content</label>
            <textarea 
              name="description"
              rows="6"
              value={formData.description}
              onChange={handleChange}
              placeholder="Type your detailed announcement here..."
              className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 transition-all outline-none resize-none"
              required
            ></textarea>
          </div>

          {/* Settings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Target Audience */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1 flex items-center gap-2">
                <Users size={14} /> Target Audience
              </label>
              <div className="flex flex-wrap gap-3">
                {['Students', 'Teachers', 'Parents'].map(group => {
                  const isSelected = formData.audience.includes(group);
                  return (
                    <button
                      key={group}
                      type="button"
                      onClick={() => toggleAudience(group)}
                      className={`
                        px-4 py-2.5 rounded-xl text-sm font-bold border transition-all flex items-center gap-2
                        ${isSelected 
                          ? 'bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-200' 
                          : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:bg-slate-50'}
                      `}
                    >
                      {isSelected ? <CheckCircle2 size={16} /> : <div className="w-4 h-4 rounded-full border-2 border-slate-300" />}
                      {group}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Priority Level */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1 flex items-center gap-2">
                <AlertTriangle size={14} /> Urgency Level
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'Normal', color: 'bg-emerald-500' },
                  { id: 'High', color: 'bg-amber-500' },
                  { id: 'Critical', color: 'bg-rose-500' }
                ].map((level) => {
                  const isActive = formData.priority === level.id;
                  return (
                    <button
                      key={level.id}
                      type="button"
                      onClick={() => setPriority(level.id)}
                      className={`
                        py-2.5 rounded-xl text-xs font-bold border transition-all relative overflow-hidden
                        ${isActive 
                          ? 'text-white border-transparent shadow-md' 
                          : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}
                      `}
                    >
                      {isActive && (
                        <div className={`absolute inset-0 ${level.color} -z-10`} />
                      )}
                      {level.id}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Date Picker (Optional override) */}
          <div className="space-y-2">
             <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1 flex items-center gap-2">
                <Calendar size={14} /> Publish Date
             </label>
             <input 
               type="date" 
               name="date"
               value={formData.date}
               onChange={handleChange}
               className="w-full md:w-auto px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-indigo-500"
             />
          </div>

        </div>

        {/* Footer */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-4">
          <button 
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-3 rounded-xl font-bold text-slate-500 hover:bg-white hover:text-slate-700 transition-colors"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            disabled={loading}
            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? 'Broadcasting...' : (
              <>
                <Send size={18} /> Publish Notice
              </>
            )}
          </button>
        </div>

      </form>

    </div>
  );
};

export default NoticeCreatePage;