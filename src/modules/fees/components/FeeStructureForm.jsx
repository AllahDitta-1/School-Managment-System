import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import { useStudents } from '../../../store/StudentContext';

const FeeStructureForm = ({ onSubmit, isLoading }) => {
  const { students } = useStudents(); // Get students for dropdown
  
  const [formData, setFormData] = useState({
    studentId: '',
    title: '',
    amount: '',
    dueDate: '',
    class: '' 
  });

  const studentOptions = students.map(s => ({
    value: s.id,
    label: `${s.name} (${s.class}-${s.section})`
  }));

  const handleStudentChange = (e) => {
    const sId = parseInt(e.target.value);
    const student = students.find(s => s.id === sId);
    setFormData({
      ...formData,
      studentId: sId,
      studentName: student.name,
      class: `${student.class} - ${student.section}`
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Select 
          label="Select Student" 
          name="studentId" 
          value={formData.studentId} 
          onChange={handleStudentChange} 
          options={studentOptions}
          required
        />

        <Input 
          label="Fee Title" 
          name="title" 
          value={formData.title} 
          onChange={handleChange} 
          placeholder="e.g. Exam Fee 2023" 
          required 
        />

        <Input 
          label="Amount (RS)" 
          type="number" 
          name="amount" 
          value={formData.amount} 
          onChange={handleChange} 
          required 
        />

        <Input 
          label="Due Date" 
          type="date" 
          name="dueDate" 
          value={formData.dueDate} 
          onChange={handleChange} 
          required 
        />
      </div>
      
      <div className="flex justify-end space-x-4 pt-4">
        <Button type="button" variant="outline" onClick={() => window.history.back()}>Cancel</Button>
        <Button type="submit" isLoading={isLoading}>Generate Invoice</Button>
      </div>
    </form>
  );
};

export default FeeStructureForm;