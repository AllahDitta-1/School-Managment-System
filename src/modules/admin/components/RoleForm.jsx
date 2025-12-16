import React, { useState, useEffect } from 'react';
import { 
  Shield, Save, X, Copy, Info, 
  CheckCircle2, AlertCircle, Loader2, Lock 
} from 'lucide-react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Checkbox from '../../../components/ui/Checkbox'; // <--- IMPORTED CHECKBOX

// --- API BRIDGE (Mock) ---
const roleApi = {
  create: (data) => new Promise(resolve => setTimeout(() => resolve({ success: true, id: Date.now() }), 1000)),
  getRoles: () => new Promise(resolve => setTimeout(() => resolve([
    { value: 'teacher', label: 'Teacher', permissions: { canManageStudents: true, canTakeAttendance: true } },
    { value: 'accountant', label: 'Accountant', permissions: { canManageFees: true, canViewReports: true } },
  ]), 500))
};

const RoleForm = ({ isOpen, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [existingRoles, setExistingRoles] = useState([]);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    copyFrom: ''
  });

  // Permissions State
  const [permissions, setPermissions] = useState({
    canManageStudents: false,
    canManageTeachers: false,
    canManageFees: false,
    canTakeAttendance: false,
    canManageExams: false,
    canViewReports: false,
    canManageSettings: false, // Admin Only usually
  });

  // Load options for "Copy Permissions"
  useEffect(() => {
    if (isOpen) {
      roleApi.getRoles().then(setExistingRoles);
    }
  }, [isOpen]);

  // Handle "Copy From" logic
  useEffect(() => {
    if (formData.copyFrom) {
      const selectedRole = existingRoles.find(r => r.value === formData.copyFrom);
      if (selectedRole && selectedRole.permissions) {
        // Merge template permissions with current state (reset others to false)
        setPermissions(prev => ({
            canManageStudents: false, 
            canManageTeachers: false,
            canManageFees: false,
            canTakeAttendance: false,
            canManageExams: false,
            canViewReports: false,
            canManageSettings: false,
            ...selectedRole.permissions 
        }));
      }
    }
  }, [formData.copyFrom, existingRoles]);

  // Auto-generate Slug
  const handleNameChange = (e) => {
    const name = e.target.value;
    const slug = name.toLowerCase().replace(/ /g, '_').replace(/[^\w-]+/g, '');
    setFormData(prev => ({ ...prev, name, slug }));
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const togglePermission = (key) => {
    setPermissions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
        ...formData,
        permissions // Send the checkbox data
    };

    try {
      await roleApi.create(payload);
      setLoading(false);
      onSuccess();
      onClose();
    } catch (error) {
      setLoading(false);
      alert("Failed to create role");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-300 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <Shield size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Create New Role</h2>
              <p className="text-xs text-slate-500">Define user group and access level.</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-8">
            <form id="roleForm" onSubmit={handleSubmit} className="space-y-6">
            
                {/* 1. Basic Info */}
                <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Input 
                                label="Role Name" 
                                name="name" 
                                placeholder="e.g. Head of Dept." 
                                value={formData.name}
                                onChange={handleNameChange}
                                required
                            />
                            {formData.slug && (
                                <p className="text-[10px] text-slate-400 mt-1.5 font-mono">
                                CODE: <span className="text-slate-600 font-bold">{formData.slug}</span>
                                </p>
                            )}
                        </div>
                        
                        <div>
                             <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Clone Permissions</label>
                             <Select 
                                name="copyFrom"
                                value={formData.copyFrom}
                                onChange={handleChange}
                                options={[
                                    { value: '', label: 'None (Start Fresh)' },
                                    ...existingRoles.map(r => ({ value: r.value, label: r.label }))
                                ]}
                                className="bg-white"
                             />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Description</label>
                        <textarea 
                            name="description"
                            rows="2"
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm resize-none"
                            placeholder="Describe the responsibilities of this role..."
                            value={formData.description}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* 2. Permission Toggles (The Checkboxes) */}
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-5">
                    <div className="flex items-center gap-2 mb-4 border-b border-slate-200 pb-2">
                        <Lock size={16} className="text-slate-400" />
                        <h3 className="text-sm font-bold text-slate-800">Access Control</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-6">
                        <Checkbox 
                            label="Manage Students (Add/Edit)" 
                            checked={permissions.canManageStudents} 
                            onChange={() => togglePermission('canManageStudents')} 
                        />
                        <Checkbox 
                            label="Manage Teachers & Staff" 
                            checked={permissions.canManageTeachers} 
                            onChange={() => togglePermission('canManageTeachers')} 
                        />
                        <Checkbox 
                            label="Fee Management (Invoices)" 
                            checked={permissions.canManageFees} 
                            onChange={() => togglePermission('canManageFees')} 
                        />
                        <Checkbox 
                            label="Mark Attendance" 
                            checked={permissions.canTakeAttendance} 
                            onChange={() => togglePermission('canTakeAttendance')} 
                        />
                        <Checkbox 
                            label="Exam & Results Entry" 
                            checked={permissions.canManageExams} 
                            onChange={() => togglePermission('canManageExams')} 
                        />
                        <Checkbox 
                            label="View Reports & Analytics" 
                            checked={permissions.canViewReports} 
                            onChange={() => togglePermission('canViewReports')} 
                        />
                         <Checkbox 
                            label="System Settings (Admin)" 
                            checked={permissions.canManageSettings} 
                            onChange={() => togglePermission('canManageSettings')}
                            className="text-rose-600 font-bold" // Warning color
                        />
                    </div>
                </div>

            </form>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3 flex-shrink-0">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            form="roleForm" // Links button to form
            type="submit"
            isLoading={loading}
            className="bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-200"
          >
            <Save size={18} className="mr-2" />
            Save Role
          </Button>
        </div>

      </div>
    </div>
  );
};

export default RoleForm;