import React, { createContext, useContext, useState } from "react";

const FeeContext = createContext();

const INITIAL_DATA = [
  {
    id: "INV-2024-001",
    studentId: "2024001",
    month: "Term 1 Tuition",
    amount: 45000,
    status: "Paid",
    dueDate: "2024-04-10",
    paidDate: "2024-04-05",
    method: "Cash",
    lineItems: [{ desc: "Term 1 Tuition", amount: 45000 }] // Added for print compatibility
  },
  {
    id: "INV-2024-002",
    studentId: "2024001",
    month: "Paper Fund",
    amount: 5000,
    status: "Paid",
    dueDate: "2024-05-10",
    paidDate: "2024-05-08",
    method: "Cash",
  },
  {
    id: "INV-2024-003",
    studentId: "2024001",
    month: "Term 2 Tuition",
    amount: 45000,
    status: "Unpaid",
    dueDate: "2024-10-10",
    paidDate: null,
    method: null,
  },
  {
    id: "INV-2024-004",
    studentId: "2024002",
    month: "Term 1 Tuition",
    amount: 45000,
    status: "Unpaid",
    dueDate: "2024-04-10",
    paidDate: null,
    method: null,
  },
];

export const FeeProvider = ({ children }) => {
  const [invoices, setInvoices] = useState(INITIAL_DATA);

  // 1. Get All (For Admin Lists)
  const getAllInvoices = () => invoices;

  // 2. Admin Updates Status
  const updateInvoiceStatus = (id, newStatus) => {
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === id
          ? {
              ...inv,
              status: newStatus,
              paidDate: newStatus === "Paid" ? new Date().toISOString() : null,
              method: newStatus === "Paid" ? "Cash (Admin)" : null,
            }
          : inv
      )
    );
  };

  // 3. Add New (UPDATED: Now spreads formData to save lineItems/descriptions)
  const addInvoice = (formData) => {
    const newInv = {
      id: `INV-${Date.now()}`,
      ...formData, // 👈 This is crucial! It saves 'lineItems' so printing works.
      status: "Unpaid",
      paidDate: null,
    };
    setInvoices([newInv, ...invoices]);
  };

  // 4. Delete Invoice (NEW: Required for Delete Button/Dialog)
  const deleteInvoice = (id) => {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
  };

  // 5. Get Stats
  const getStats = () => {
    const totalCollected = invoices
      .filter((inv) => inv.status === "Paid")
      .reduce((sum, inv) => sum + Number(inv.amount), 0);

    return { totalCollected };
  };

  return (
    <FeeContext.Provider
      value={{
        getAllInvoices,
        updateInvoiceStatus,
        addInvoice,
        deleteInvoice, 
        getStats, 
      }}
    >
      {children}
    </FeeContext.Provider>
  );
};

export const useFees = () => useContext(FeeContext);