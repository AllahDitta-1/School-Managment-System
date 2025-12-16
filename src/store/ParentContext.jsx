import React, { createContext, useContext, useState } from "react";

const ParentContext = createContext();

export const useParents = () => useContext(ParentContext);

export const ParentProvider = ({ children }) => {
  // Dummy Data for Parents
  const [parents, setParents] = useState([
    {
      id: 1,
      name: "Robert Sullivan",
      email: "parent@school.com",
      phone: "9876543210",
      studentIds: [1], // Links to Student ID 1
    },
    {
      id: 2,
      name: "Mary Doe",
      email: "mary@school.com",
      phone: "1234567890",
      studentIds: [2],
    },
  ]);

  const addParent = (parent) => {
    setParents((prev) => [...prev, { ...parent, id: Date.now() }]);
  };

  const updateParent = (id, updatedData) => {
    setParents((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedData } : p))
    );
  };

  const deleteParent = (id) => {
    setParents((prev) => prev.filter((p) => p.id !== id));
  };

  // Get parent profile by email (for login)
  const getParentByEmail = (email) => {
    return parents.find((p) => p.email === email);
  };

  return (
    <ParentContext.Provider
      value={{
        parents,
        addParent,
        updateParent,
        deleteParent,
        getParentByEmail,
      }}
    >
      {children}
    </ParentContext.Provider>
  );
};
