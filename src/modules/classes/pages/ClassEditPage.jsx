import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Save, 
  ArrowLeft, 
  Layout, 
  Layers, 
  MapPin, 
  Loader2,
  Info 
} from 'lucide-react';

const ClassEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Mock Data (In real app, fetch via useEffect)
  const [formData, setFormData] = useState({
    name: 'Grade 10',
    section: 'A',
    room: '101'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      // alert("Class Updated Successfully!"); // Optional: Toast is better
      navigate('/classes');
    }, 800);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* --- TOP NAVIGATION --- */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/classes')} 
          className="p-2 rounded-full hover:bg-slate-200 text-slate-500 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Edit Class Details</h1>
          <p className="text-slate-500 text-sm">Update specific information for this class section.</p>
        </div>
      </div>

      {/* --- MAIN CARD --- */}
      <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
        
        {/* Card Header / Info Banner */}
        <div className="bg-indigo-50/50 border-b border-indigo-100 px-8 py-4 flex items-start gap-3">
          <Info className="text-indigo-600 mt-0.5 shrink-0" size={18} />
          <p className="text-sm text-indigo-900 leading-relaxed">
            You are editing <strong>Class ID #{id}</strong>. Changes made here will immediately reflect in the student and teacher dashboards.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-8 space-y-8">
            
            {/* Field: Class Name */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Class Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                  <Layout size={18} />
                </div>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                  placeholder="e.g. Grade 10"
                />
              </div>
            </div>

            {/* Grid for Section and Room */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Field: Section */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Section</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                    <Layers size={18} />
                  </div>
                  <input 
                    type="text" 
                    value={formData.section}
                    onChange={(e) => setFormData({...formData, section: e.target.value})}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                    placeholder="e.g. A, Red, Science"
                  />
                </div>
              </div>

              {/* Field: Room */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Room Number</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                    <MapPin size={18} />
                  </div>
                  <input 
                    type="text" 
                    value={formData.room}
                    onChange={(e) => setFormData({...formData, room: e.target.value})}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                    placeholder="e.g. 101, Lab 3"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* --- FOOTER ACTIONS --- */}
          <div className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <button 
              type="button" 
              onClick={() => navigate('/classes')}
              className="text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors"
            >
              Cancel
            </button>
            
            <button 
              type="submit" 
              disabled={loading}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-200 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <Save size={18} /> Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClassEditPage;