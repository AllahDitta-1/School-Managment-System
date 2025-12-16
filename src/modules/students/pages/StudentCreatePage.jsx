import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentForm from "../components/StudentForm";

const StudentCreatePage = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (formData) => {
    setIsLoading(true);
    console.log("Submitting new student:", formData);

    // Simulate API Call
    setTimeout(() => {
      setIsLoading(false);
      alert("Student created successfully!");
      navigate("/students"); // Go back to list
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Add New Student</h1>
      <StudentForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
};

export default StudentCreatePage;
