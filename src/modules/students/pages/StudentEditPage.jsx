import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import StudentForm from '../components/StudentForm';

const StudentEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [studentData, setStudentData] = useState(null);

  // Simulate fetching student data to edit
  useEffect(() => {
    // In a real app, you would fetch from API: api.get(`/students/${id}`)
    console.log("Fetching data for student ID:", id);
    
    // Simulating a delay and setting dummy data
    setTimeout(() => {
      setStudentData({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@school.com',
        phone: '123-456-7890',
        dob: '2008-05-15',
        gender: 'male',
        bloodGroup: 'O+',
        address: '123 Main St',
        class: '10',
        section: 'A',
        rollNumber: '101',
        parentName: 'Mike Doe',
        parentPhone: '987-654-3210',
      });
    }, 500);
  }, [id]);

  const handleUpdate = (formData) => {
    setIsLoading(true);
    console.log('Updating student:', formData);
    
    // Simulate API Update
    setTimeout(() => {
      setIsLoading(false);
      alert('Student updated successfully!');
      navigate('/students'); 
    }, 1500);
  };

  if (!studentData) {
    return <div className="p-10 text-center">Loading student data...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Edit Student</h1>
      <StudentForm 
        initialData={studentData} 
        onSubmit={handleUpdate} 
        isLoading={isLoading} 
      />
    </div>
  );
};

export default StudentEditPage;