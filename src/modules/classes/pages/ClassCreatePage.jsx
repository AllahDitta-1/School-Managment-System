import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Layout, 
  Layers, 
  User, 
  MapPin, 
  Save, 
  Loader2, 
  Info 
} from 'lucide-react';
import { useClasses } from '../../../store/ClassContext';

const ClassCreatePage = () => {
  const navigate = useNavigate();
  const { addClass } = useClasses();
  const [isLoading, setIsLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    section: '',
    teacher: '',
    room: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Save to Context
    addClass(formData);

    // Simulate Network Delay for UX
    setTimeout(() => {
      setIsLoading(false);
      navigate('/classes');
    }, 800);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* --- HEADER --- */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/classes')} 
          className="p-2 rounded-full hover:bg-slate-200 text-slate-500 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Create New Class</h1>
          <p className="text-slate-500 text-sm">Add a new academic section to the school roster.</p>
        </div>
      </div>

      {/* --- MAIN CARD --- */}
      <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
        
        {/* Info Banner */}
        <div className="bg-indigo-50/50 border-b border-indigo-100 px-8 py-4 flex items-start gap-3">
          <Info className="text-indigo-600 mt-0.5 shrink-0" size={18} />
          <p className="text-sm text-indigo-900 leading-relaxed">
            <strong>Tip:</strong> Create specific sections (e.g., "Grade 10 - A") rather than generic grades for better student management.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-8 space-y-8">
            
            {/* 1. Class Name */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Class Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                  <Layout size={18} />
                </div>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                  placeholder="e.g. Grade 10"
                />
              </div>
            </div>

            {/* 2. Grid: Section & Room */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Section</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                    <Layers size={18} />
                  </div>
                  <input 
                    type="text" 
                    name="section"
                    required
                    value={formData.section}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                    placeholder="e.g. A, Blue"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Room Number</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                    <MapPin size={18} />
                  </div>
                  <input 
                    type="text" 
                    name="room"
                    required
                    value={formData.room}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                    placeholder="e.g. 104"
                  />
                </div>
              </div>
            </div>

            {/* 3. Assign Teacher */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Assign Teacher (Optional)</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                  <User size={18} />
                </div>
                <input 
                  type="text" 
                  name="teacher"
                  value={formData.teacher}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                  placeholder="e.g. Mr. Anderson"
                />
              </div>
            </div>

          </div>

          {/* --- FOOTER ACTIONS --- */}
          <div className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-4">
            <button 
              type="button" 
              onClick={() => navigate('/classes')}
              className="px-4 py-2.5 text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors"
            >
              Cancel
            </button>
            
            <button 
              type="submit" 
              disabled={isLoading}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-200 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Creating...
                </>
              ) : (
                <>
                  <Save size={18} /> Create Class
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClassCreatePage;