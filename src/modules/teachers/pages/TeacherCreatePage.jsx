import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TeacherForm from '../components/TeacherForm';
import { useTeachers } from '../../../store/TeacherContext';

const TeacherCreatePage = () => {
  const navigate = useNavigate();
  const { addTeacher } = useTeachers();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (formData) => {
    setIsLoading(true);
    
    // This updates the frontend "Context" memory
    addTeacher(formData);

    // Simulate network delay
    setTimeout(() => {
      setIsLoading(false);
      navigate('/teachers');
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Add New Teacher</h1>
      <TeacherForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
};

export default TeacherCreatePage;