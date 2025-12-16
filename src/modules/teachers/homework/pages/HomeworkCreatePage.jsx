import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../../components/ui/Button';
import Input from '../../../../components/ui/Input';
import Select from '../../../../components/ui/Select';
import { useHomework } from '../../../../store/HomeworkContext';
import { useClasses } from '../../../../store/ClassContext';
import { useSubjects } from '../../../../store/SubjectContext';

const HomeworkCreatePage = () => {
  const navigate = useNavigate();
  const { addHomework } = useHomework();
  const { classes } = useClasses();
  const { subjects } = useSubjects();
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    classId: '',
    subjectId: '',
    title: '',
    description: '',
    dueDate: '',
    assignedBy: 'Admin User'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    addHomework({
      ...formData,
      classId: parseInt(formData.classId),
      subjectId: parseInt(formData.subjectId)
    });

    setTimeout(() => {
      setIsLoading(false);
      navigate('/homework');
    }, 800);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Assign New Homework</h1>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select 
            label="Select Class" 
            value={formData.classId} 
            onChange={(e) => setFormData({...formData, classId: e.target.value})}
            options={classes.map(c => ({ value: c.id, label: `${c.name} - ${c.section}` }))}
            required
          />
          <Select 
            label="Subject" 
            value={formData.subjectId} 
            onChange={(e) => setFormData({...formData, subjectId: e.target.value})}
            options={subjects.map(s => ({ value: s.id, label: s.name }))}
            required
          />
        </div>

        <Input 
          label="Title" 
          value={formData.title} 
          onChange={(e) => setFormData({...formData, title: e.target.value})}
          placeholder="e.g. Chapter 5 Review"
          required 
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description / Instructions</label>
          <textarea 
            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            rows="4"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            required
          ></textarea>
        </div>

        <Input 
          label="Due Date" 
          type="date" 
          value={formData.dueDate} 
          onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
          required 
        />

        <div className="flex justify-end space-x-4 pt-4">
          <Button type="button" variant="outline" onClick={() => window.history.back()}>Cancel</Button>
          <Button type="submit" isLoading={isLoading}>Assign</Button>
        </div>
      </form>
    </div>
  );
};

export default HomeworkCreatePage;