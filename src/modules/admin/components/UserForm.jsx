import React, { useState } from 'react';
import { 
  User, Mail, Lock, Shield, 
  CheckCircle2, RefreshCw, Save 
} from 'lucide-react';
import Button from '../../../components/ui/Button';

const UserForm = ({ onSubmit, isLoading, initialData = {} }) => {
  const [formData, setFormData] = useState({
    name: initialData.name || '',
    email: initialData.email || '',
    role: initialData.role || 'teacher',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generatePassword = () => {
    const randomPass = Math.random().toString(36).slice(-8) + "!@#";
    setFormData({ ...formData, password: randomPass });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden font-sans">
      
      {/* Header */}
      <div className="p-6 border-b border-slate-100 bg-slate-50/50">
        <h2 className="text-lg font-bold text-slate-900">User Details</h2>
        <p className="text-xs text-slate-500">Create account credentials for staff.</p>
      </div>

      <div className="p-8 space-y-8">
        
        {/* Role Selector */}
        <div>
          <label className="text-xs font-bold text-slate-500 uppercase mb-3 block">Access Level</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {['admin', 'teacher', 'accountant', 'librarian'].map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setFormData({ ...formData, role })}
                className={`
                  p-3 rounded-xl border text-sm font-bold capitalize transition-all flex flex-col items-center gap-2
                  ${formData.role === role 
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                    : 'border-slate-200 text-slate-500 hover:bg-slate-50'}
                `}
              >
                <Shield size={18} className={formData.role === role ? 'text-indigo-600' : 'text-slate-400'} />
                {role}
              </button>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputGroup label="Full Name" icon={User}>
            <input 
              name="name" value={formData.name} onChange={handleChange} required
              placeholder="John Doe"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 placeholder:font-normal placeholder:text-slate-400"
            />
          </InputGroup>

          <InputGroup label="Email Address" icon={Mail}>
            <input 
              name="email" type="email" value={formData.email} onChange={handleChange} required
              placeholder="john@school.com"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 placeholder:font-normal placeholder:text-slate-400"
            />
          </InputGroup>

          <div className="md:col-span-2">
            <label className="text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Password</label>
            <div className="flex gap-2">
              <div className="relative flex-1 group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input 
                  name="password" type="text" value={formData.password} onChange={handleChange} required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 placeholder:font-normal placeholder:text-slate-400"
                />
              </div>
              <button 
                type="button" 
                onClick={generatePassword}
                className="bg-slate-100 hover:bg-slate-200 text-slate-600 p-3 rounded-xl transition-colors tooltip"
                title="Generate Secure Password"
              >
                <RefreshCw size={20} />
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
        <Button variant="ghost" onClick={() => window.history.back()}>Cancel</Button>
        <Button 
          type="submit" 
          isLoading={isLoading} 
          className="bg-slate-900 hover:bg-slate-800 text-white shadow-lg"
        >
          <Save size={18} className="mr-2" /> Save User
        </Button>
      </div>

    </form>
  );
};

const InputGroup = ({ label, icon: Icon, children }) => (
  <div>
    <label className="text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">{label}</label>
    <div className="relative group">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors">
        <Icon size={18} />
      </div>
      {children}
    </div>
  </div>
);

export default UserForm;