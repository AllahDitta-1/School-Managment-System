import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ExamForm from '../components/ExamForm';
import { useExams } from '../../../store/ExamContext';

const ExamCreatePage = () => {
  const navigate = useNavigate();
  const { addExam } = useExams();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (formData) => {
    setIsLoading(true);
    addExam(formData);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/exams'); // Redirect to exams list
    }, 800);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Create New Exam Schedule</h1>
      <ExamForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
};

export default ExamCreatePage;

