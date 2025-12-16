import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const ClassForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    name: '',
    section: '',
    teacher: '',
    room: ''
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
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Class Details</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Select 
          label="Class Name" 
          name="name" 
          value={formData.name} 
          onChange={handleChange} 
          required
          options={[
            { value: 'Class 1', label: 'Class 1' },
            { value: 'Class 2', label: 'Class 2' },
            { value: 'Class 3', label: 'Class 3' },
            { value: 'Class 4', label: 'Class 4' },
            { value: 'Class 5', label: 'Class 5' },
            { value: 'Class 6', label: 'Class 6' },
            { value: 'Class 7', label: 'Class 7' },
            { value: 'Class 8', label: 'Class 8' },
            { value: 'Class 9', label: 'Class 9' },
            { value: 'Class 10', label: 'Class 10' },
            { value: 'Class 11', label: 'Class 11' },
            { value: 'Class 12', label: 'Class 12' },
          ]}
        />

        <Select 
          label="Section" 
          name="section" 
          value={formData.section} 
          onChange={handleChange} 
          required
          options={[
            { value: 'A', label: 'Section A' },
            { value: 'B', label: 'Section B' },
            { value: 'C', label: 'Section C' },
            { value: 'D', label: 'Section D' },
          ]}
        />

        {/* In a real app, you would map over teachers list here */}
        <Select 
          label="Class Teacher" 
          name="teacher" 
          value={formData.teacher} 
          onChange={handleChange} 
          options={[
            { value: 'Pending', label: 'Assign Later' },
            { value: 'Mr. Robert Brown', label: 'Mr. Robert Brown' },
            { value: 'Ms. Sarah Connor', label: 'Ms. Sarah Connor' },
            { value: 'Dr. Emmet Brown', label: 'Dr. Emmet Brown' },
          ]}
        />

        <Input 
          label="Room Number" 
          name="room" 
          value={formData.room} 
          onChange={handleChange} 
          placeholder="e.g. 101"
          required 
        />
      </div>

      <div className="flex justify-end space-x-4 pt-4 border-t">
        <Button type="button" variant="outline" onClick={() => window.history.back()}>Cancel</Button>
        <Button type="submit" isLoading={isLoading}>Create Class</Button>
      </div>
    </form>
  );
};

export default ClassForm;