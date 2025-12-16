import React, { createContext, useContext, useState } from 'react';

const SubjectContext = createContext();

export const SubjectProvider = ({ children }) => {
  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Mathematics', code: 'MATH101', type: 'Theory' },
    { id: 2, name: 'English Literature', code: 'ENG101', type: 'Theory' },
    { id: 3, name: 'Physics', code: 'PHY101', type: 'Practical' },
    { id: 4, name: 'Chemistry', code: 'CHEM101', type: 'Practical' },
    { id: 5, name: 'History', code: 'HIS101', type: 'Theory' },
  ]);

  const addSubject = (subject) => {
    setSubjects([...subjects, { ...subject, id: subjects.length + 1 }]);
  };

  const deleteSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  return (
    <SubjectContext.Provider value={{ subjects, addSubject, deleteSubject }}>
      {children}
    </SubjectContext.Provider>
  );
};

export const useSubjects = () => useContext(SubjectContext);