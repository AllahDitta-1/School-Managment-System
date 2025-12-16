import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FeeStructureForm from '../components/FeeStructureForm';
import { useFees } from '../../../store/FeeContext';

const FeeStructureFormPage = () => {
  const navigate = useNavigate();
  const { addInvoice } = useFees();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (data) => {
    setIsLoading(true);
    // Convert amount to number
    addInvoice({ ...data, amount: parseFloat(data.amount) });
    
    setTimeout(() => {
      setIsLoading(false);
      navigate('/fees');
    }, 800);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Create New Invoice</h1>
      <FeeStructureForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
};

export default FeeStructureFormPage;