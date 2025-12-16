import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const SubjectForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    type: 'Theory'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ name: '', code: '', type: 'Theory' }); // Reset form
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
      <h3 className="text-sm font-bold text-gray-700 mb-3">Add New Subject</h3>
      <div className="flex flex-col md:flex-row gap-4 items-end">
        <Input 
          label="Subject Name" 
          name="name" 
          value={formData.name} 
          onChange={handleChange} 
          placeholder="e.g. Biology" 
          required 
          className="flex-1"
        />
        <Input 
          label="Subject Code" 
          name="code" 
          value={formData.code} 
          onChange={handleChange} 
          placeholder="e.g. BIO101" 
          required 
          className="w-32"
        />
        <Select 
          label="Type" 
          name="type" 
          value={formData.type} 
          onChange={handleChange} 
          options={[
            { value: 'Theory', label: 'Theory' },
            { value: 'Practical', label: 'Practical' }
          ]}
          className="w-40"
        />
        <div className="flex gap-2 pb-1">
          <Button type="submit" size="md">Add</Button>
          {onCancel && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
        </div>
      </div>
    </form>
  );
};

export default SubjectForm;