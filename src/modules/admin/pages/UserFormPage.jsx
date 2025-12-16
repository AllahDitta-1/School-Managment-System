import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import UserForm from '../components/UserForm'; // Import the form we made

const UserFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // If ID exists, it's Edit Mode
  const isEditMode = Boolean(id);
  const [loading, setLoading] = useState(false);

  // Mock Fetch Logic (for edit mode)
  const initialData = isEditMode 
    ? { name: 'Sarah Connor', email: 'sarah@school.com', role: 'teacher' } 
    : {};

  const handleSubmit = (formData) => {
    setLoading(true);
    
    // Simulate API Save
    setTimeout(() => {
      console.log(isEditMode ? 'Updating:' : 'Creating:', formData);
      setLoading(false);
      navigate('/admin/users'); // Go back to list
    }, 1000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12 animate-in fade-in duration-500 font-sans">
      
      {/* Back Button */}
      <button 
        onClick={() => navigate('/admin/users')}
        className="flex items-center text-slate-500 hover:text-slate-900 font-medium transition-colors mb-4"
      >
        <ArrowLeft size={18} className="mr-2" /> Back to Users
      </button>

      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          {isEditMode ? 'Edit User' : 'Create New User'}
        </h1>
        <p className="text-slate-500 mt-1">
          {isEditMode ? 'Update account details and permissions.' : 'Add a new staff member or admin to the system.'}
        </p>
      </div>

      {/* The Form */}
      <UserForm 
        onSubmit={handleSubmit} 
        isLoading={loading} 
        initialData={initialData} 
      />

    </div>
  );
};

export default UserFormPage;