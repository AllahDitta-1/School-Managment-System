//  CHANGE THIS TO TRUE WHEN PHP IS READY
const USE_REAL_BACKEND = false; 
const BASE_URL = 'http://localhost/school-backend/api/fees';

// --- MOCK DATA (Keep this for UI testing) ---
const mockInvoices = [
  { id: 101, studentId: 2024001, month: "October 2024 Tuition", amount: 4500, status: "Paid", dueDate: "2024-10-10", paidDate: "2024-10-05" },
  { id: 102, studentId: 2024045, month: "October 2024 Tuition", amount: 4500, status: "Unpaid", dueDate: "2024-10-10", paidDate: null },
  { id: 103, studentId: 2024012, month: "Bus Fee - Term 1", amount: 12000, status: "Unpaid", dueDate: "2024-09-30", paidDate: null },
];

export const feeApi = {
  
  // 1. GET ALL INVOICES
  getAll: async () => {
    if (USE_REAL_BACKEND) {
      const res = await fetch(`${BASE_URL}/get_invoices.php`);
      return await res.json();
    } else {
      return new Promise(resolve => setTimeout(() => resolve(mockInvoices), 500));
    }
  },

  // 2. CREATE INVOICE
  create: async (invoiceData) => {
    if (USE_REAL_BACKEND) {
      const res = await fetch(`${BASE_URL}/create_invoice.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(invoiceData)
      });
      return await res.json();
    } else {
      return new Promise(resolve => setTimeout(() => {
        const newInvoice = { ...invoiceData, id: Math.floor(Math.random() * 10000), status: 'Unpaid' };
        resolve(newInvoice);
      }, 800));
    }
  },

  // 3. UPDATE STATUS (Mark Paid/Unpaid)
  updateStatus: async (id, status) => {
    if (USE_REAL_BACKEND) {
      const res = await fetch(`${BASE_URL}/update_status.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status })
      });
      return await res.json();
    } else {
      return new Promise(resolve => setTimeout(() => resolve({ success: true }), 300));
    }
  }
};