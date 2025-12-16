import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const TeacherForm = ({ initialData = {}, onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    name: initialData.name || '',
    email: initialData.email || '',
    phone: initialData.phone || '',
    subject: initialData.subject || '',
    qualification: initialData.qualification || '',
    salary: initialData.salary || '',
    joinDate: initialData.joinDate || '',
    address: initialData.address || '',
    gender: initialData.gender || '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Personal Info */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} required />
          <Input label="Email" type="email" name="email" value={formData.email} onChange={handleChange} required />
          <Input label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} required />
          
          <Select 
            label="Gender" 
            name="gender" 
            value={formData.gender} 
            onChange={handleChange} 
            options={[
              { value: 'male', label: 'Male' },
              { value: 'female', label: 'Female' }
            ]}
          />
          <Input label="Address" name="address" value={formData.address} onChange={handleChange} />
        </div>
      </div>

      {/* Professional Info */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Professional Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Input label="Subject Specialization" name="subject" value={formData.subject} onChange={handleChange} required placeholder="e.g. Mathematics" />
          <Input label="Qualification" name="qualification" value={formData.qualification} onChange={handleChange} required placeholder="e.g. M.Sc, B.Ed" />
          <Input label="Monthly Salary" type="number" name="salary" value={formData.salary} onChange={handleChange} />
          <Input label="Joining Date" type="date" name="joinDate" value={formData.joinDate} onChange={handleChange} />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end space-x-4">
        <Button type="button" variant="outline" onClick={() => window.history.back()}>Cancel</Button>
        <Button type="submit" isLoading={isLoading}>Save Teacher</Button>
      </div>
    </form>
  );
};

export default TeacherForm;