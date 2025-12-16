import React, { useState, useEffect, useRef } from 'react';
import { 
  School, Globe, Bell, Shield, 
  CheckCircle2, AlertCircle, 
  Mail, Smartphone, Building2, ChevronRight, Loader2
} from 'lucide-react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { adminApi } from '../../../api/adminApi';

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);
  const [isDirty, setIsDirty] = useState(false);

  const [form, setForm] = useState({});
  const [initialForm, setInitialForm] = useState({});
  
  // Ref for file input
  const fileInputRef = useRef(null);

  // 1. LOAD DATA
  useEffect(() => {
    const loadSettings = async () => {
      setIsLoading(true);
      try {
        const data = await adminApi.getSettings();
        setForm(data);
        setInitialForm(data);
      } catch (err) {
        console.error("Failed to load settings", err);
      } finally {
        setIsLoading(false);
      }
    };
    loadSettings();
  }, []);

  // 2. HANDLE CHANGES
  const handleChange = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    const updatedForm = { ...form, [field]: value };
    setForm(updatedForm);
    setIsDirty(JSON.stringify(updatedForm) !== JSON.stringify(initialForm));
    setSaveStatus(null);
  };

  // --- IMAGE UPLOAD LOGIC ---
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setForm(prev => ({ ...prev, logoUrl: imageUrl })); // Preview
      setIsDirty(true);
      // Note: In real app, you would upload 'file' to server here or on save
    }
  };

  const handleRemoveImage = () => {
    setForm(prev => ({ ...prev, logoUrl: null }));
    setIsDirty(true);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // 3. SUBMIT DATA
  const handleSubmit = async () => {
    setIsSaving(true);
    setSaveStatus(null);
    try {
      await adminApi.updateSettings(form);
      setInitialForm(form);
      setIsDirty(false);
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 4000);
    } catch (error) {
      setSaveStatus('error');
      alert("Failed to save settings.");
    } finally {
      setIsSaving(false);
    }
  };

  const tabs = [
    { id: 'general', label: 'School Profile', icon: School, desc: 'Identity & Contact' },
    { id: 'localization', label: 'Localization', icon: Globe, desc: 'Currency & Time' },
    { id: 'features', label: 'Features', icon: Shield, desc: 'Portals & Modules' },
    { id: 'notifications', label: 'Notifications', icon: Bell, desc: 'Email & SMS' },
  ];

  if (isLoading) return <SettingsSkeleton />;

  return (
    <div className="max-w-7xl mx-auto pb-20 px-4 sm:px-6">
      
      {/* Sticky Header */}
      <div className="sticky top-0 z-20 bg-gray-50/90 backdrop-blur-md border-b border-gray-200/60 py-5 -mx-6 px-6 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">System Settings</h1>
          <p className="text-sm text-slate-500 mt-0.5">Configure global preferences for your institution</p>
        </div>
        
        <div className="flex items-center gap-3 shadow-sm bg-white p-1.5 rounded-xl border border-gray-100">
          {saveStatus === 'success' && <span className="text-emerald-600 text-sm font-medium flex items-center px-3 animate-in fade-in"><CheckCircle2 className="w-4 h-4 mr-1.5" /> Saved</span>}
          {isDirty && saveStatus !== 'success' && <span className="text-amber-600 text-sm font-medium flex items-center px-3 animate-in fade-in"><AlertCircle className="w-4 h-4 mr-1.5" /> Unsaved Changes</span>}
          
          <Button onClick={handleSubmit} isLoading={isSaving} disabled={!isDirty} className={`${isDirty ? 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 text-white shadow-md' : 'bg-gray-100 text-gray-400 shadow-none cursor-not-allowed'} transition-all duration-300 rounded-lg px-6 py-2 font-medium`}>
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Sidebar */}
        <nav className="lg:col-span-3 space-y-2 sticky top-32">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center p-3.5 rounded-xl transition-all duration-300 group text-left relative overflow-hidden ${isActive ? 'bg-white shadow-sm ring-1 ring-indigo-50' : 'hover:bg-white/60 hover:shadow-sm text-slate-500'}`}>
                {isActive && <div className="absolute left-0 top-3 bottom-3 w-1 bg-indigo-500 rounded-r-full" />}
                <div className={`p-2.5 rounded-lg mr-3 shrink-0 transition-colors duration-300 ${isActive ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-100 text-slate-400 group-hover:bg-indigo-50/50 group-hover:text-indigo-500'}`}><tab.icon className="w-5 h-5" /></div>
                <div className="flex-1"><span className={`block text-sm font-semibold transition-colors ${isActive ? 'text-slate-800' : 'text-slate-600'}`}>{tab.label}</span><span className={`block text-xs mt-0.5 transition-colors ${isActive ? 'text-indigo-500/80' : 'text-slate-400'}`}>{tab.desc}</span></div>
                {isActive && <ChevronRight className="w-4 h-4 text-indigo-300 ml-2" />}
              </button>
            );
          })}
        </nav>

        {/* Content */}
        <div className="lg:col-span-9 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden min-h-[500px]">
            
            {/* --- GENERAL TAB --- */}
            {activeTab === 'general' && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex justify-between items-center">
                  <div><h2 className="text-lg font-bold text-slate-800">School Profile</h2><p className="text-sm text-slate-500 mt-1">Information visible on reports and ID cards</p></div>
                  <Building2 className="text-slate-200 w-10 h-10" />
                </div>
                
                <div className="p-8 space-y-8">
                  {/* IMAGE UPLOAD SECTION */}
                  <div className="flex items-center gap-6 p-6 bg-slate-50/50 rounded-2xl border border-dashed border-slate-300 hover:bg-slate-50 transition-colors">
                    <div className="h-24 w-24 rounded-full bg-white border-4 border-white shadow-md flex items-center justify-center text-slate-300 relative overflow-hidden group">
                      {form.logoUrl ? (
                        <img src={form.logoUrl} alt="Logo" className="h-full w-full object-cover" />
                      ) : (
                        <School className="w-10 h-10 group-hover:scale-110 transition-transform duration-300" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-800">The Punjab School</h3>
                      <p className="text-xs text-slate-500 mt-1 mb-4">Recommended 500x500px (PNG, JPG)</p>
                      
                      <div className="flex gap-3">
                        {/* Hidden Input */}
                        <input 
                          type="file" 
                          ref={fileInputRef} 
                          className="hidden" 
                          accept="image/*"
                          onChange={handleImageUpload} 
                        />
                        
                        <button 
                          type="button"
                          onClick={() => fileInputRef.current.click()} 
                          className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm shadow-indigo-200 transition-all"
                        >
                          Upload New
                        </button>
                        
                        {form.logoUrl && (
                          <button 
                            type="button" 
                            onClick={handleRemoveImage}
                            className="text-xs bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 px-4 py-2 rounded-lg font-medium transition-all"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <Input label="School Name" value={form.schoolName || ''} onChange={handleChange('schoolName')} icon={Building2} />
                    <Input label="School Code" value={form.schoolCode || ''} onChange={handleChange('schoolCode')} />
                    <Input label="Contact Email" type="email" value={form.contactEmail || ''} onChange={handleChange('contactEmail')} icon={Mail} />
                    <Input label="Phone Number" value={form.contactPhone || ''} onChange={handleChange('contactPhone')} icon={Smartphone} />
                    <div className="md:col-span-2">
                      <Input label="Address" value={form.address || ''} onChange={handleChange('address')} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Other tabs remain unchanged... */}
            {activeTab === 'localization' && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="p-6 border-b border-slate-100 bg-slate-50/30"><h2 className="text-lg font-bold text-slate-800">Localization</h2><p className="text-sm text-slate-500 mt-1">Regional formats and time settings</p></div>
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  <Input label="Academic Year" value={form.academicYear || ''} onChange={handleChange('academicYear')} />
                  <Select label="Timezone" value={form.timezone || 'America/New_York'} onChange={handleChange('timezone')} options={[{ value: 'America/New_York', label: 'New York (GMT-5)' }, { value: 'Asia/Karachi', label: 'Karachi (GMT+5)' }]} />
                  <Select label="Currency" value={form.currency || 'USD'} onChange={handleChange('currency')} options={[{ value: 'USD', label: 'USD ($)' }, { value: 'PKR', label: 'PKR (Rs)' }]} />
                  <Select label="Date Format" value={form.dateFormat || 'MM/DD/YYYY'} onChange={handleChange('dateFormat')} options={[{ value: 'DD/MM/YYYY', label: '31/12/2024' }, { value: 'YYYY-MM-DD', label: '2024-12-31' }]} />
                </div>
              </div>
            )}

            {activeTab === 'features' && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="p-6 border-b border-slate-100 bg-slate-50/30"><h2 className="text-lg font-bold text-slate-800">Modules & Access</h2><p className="text-sm text-slate-500 mt-1">Toggle system capabilities</p></div>
                <div className="divide-y divide-slate-100">
                  <ToggleRow title="Student Portal" desc="Enable students to login." checked={form.studentPortalEnabled} onChange={handleChange('studentPortalEnabled')} icon={School} />
                  <ToggleRow title="Parent Portal" desc="Enable parents to login." checked={form.parentPortalEnabled} onChange={handleChange('parentPortalEnabled')} icon={Shield} />
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="p-6 border-b border-slate-100 bg-slate-50/30"><h2 className="text-lg font-bold text-slate-800">Notifications</h2></div>
                <div className="p-8 space-y-6">
                  <NotificationCard title="Email Alerts" desc="Send automated emails." icon={Mail} checked={form.emailNotifications} onChange={handleChange('emailNotifications')} />
                  <NotificationCard title="SMS Alerts" desc="Send texts." icon={Smartphone} checked={form.smsEnabled} onChange={handleChange('smsEnabled')} />
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

// UI Helpers (ToggleRow, NotificationCard, Switch, Skeleton) - Copy from previous version
const ToggleRow = ({ title, desc, checked, onChange, icon: Icon }) => (
  <div className="flex items-center justify-between p-6 hover:bg-slate-50/50 transition-colors group">
    <div className="flex items-center gap-4">
      <div className={`p-2.5 rounded-lg ${checked ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-400'} transition-colors duration-300`}><Icon size={20} /></div>
      <div><h3 className="text-sm font-bold text-slate-800">{title}</h3><p className="text-sm text-slate-500 mt-0.5">{desc}</p></div>
    </div>
    <Switch checked={checked} onChange={onChange} />
  </div>
);

const NotificationCard = ({ title, desc, icon: Icon, checked, onChange, children }) => (
  <div className={`border rounded-xl p-5 transition-all duration-300 ${checked ? 'border-indigo-200 bg-indigo-50/10 shadow-sm' : 'border-slate-200 hover:border-slate-300'}`}>
    <div className="flex items-start justify-between mb-2">
      <div className="flex gap-4">
        <div className={`p-2.5 rounded-lg h-fit ${checked ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'} transition-colors`}><Icon size={20} /></div>
        <div><h3 className="font-bold text-slate-800">{title}</h3><p className="text-sm text-slate-500 mt-1">{desc}</p></div>
      </div>
      <Switch checked={checked} onChange={onChange} />
    </div>
    {children}
  </div>
);

const Switch = ({ checked, onChange }) => (
  <button onClick={(e) => { e.target.checked = !checked; onChange({ target: { type: 'checkbox', checked: !checked } }); }} className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-4 focus:ring-indigo-500/20 ${checked ? 'bg-indigo-600' : 'bg-slate-200'}`}>
    <span className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
  </button>
);

const SettingsSkeleton = () => (
  <div className="max-w-7xl mx-auto pb-12 px-6 space-y-8 animate-pulse">
    <div className="h-20 bg-slate-200 rounded-xl w-full"></div>
    <div className="grid grid-cols-4 gap-8">
      <div className="col-span-1 space-y-4">{[1,2,3,4].map(i => <div key={i} className="h-14 bg-slate-200 rounded-xl"></div>)}</div>
      <div className="col-span-3 h-96 bg-slate-200 rounded-2xl"></div>
    </div>
  </div>
);

export default SettingsPage;