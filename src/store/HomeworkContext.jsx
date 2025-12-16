import React, { createContext, useContext, useState } from 'react';

const HomeworkContext = createContext();

export const HomeworkProvider = ({ children }) => {
  const [homeworkList, setHomeworkList] = useState([
    { 
      id: 1, 
      classId: 1, // Class 10 - A (Based on dummy data)
      subjectId: 1, // Math
      title: 'Algebra Exercises', 
      description: 'Complete exercises 5.1 to 5.5 from the textbook.',
      dueDate: '2023-10-25',
      assignedBy: 'Mr. Robert Brown'
    },
    { 
      id: 2, 
      classId: 1, 
      subjectId: 2, // English
      title: 'Essay Writing', 
      description: 'Write an essay on "The impact of Technology".',
      dueDate: '2023-10-28',
      assignedBy: 'Ms. Sarah Connor'
    }
  ]);

  const addHomework = (homework) => {
    setHomeworkList([...homeworkList, { ...homework, id: Date.now() }]);
  };

  const deleteHomework = (id) => {
    setHomeworkList(homeworkList.filter(h => h.id !== id));
  };

  return (
    <HomeworkContext.Provider value={{ homeworkList, addHomework, deleteHomework }}>
      {children}
    </HomeworkContext.Provider>
  );
};

export const useHomework = () => useContext(HomeworkContext);