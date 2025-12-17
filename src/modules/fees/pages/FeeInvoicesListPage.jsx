import React, { useState, useMemo } from "react";
import {
  Plus,
  CreditCard,
  AlertCircle,
  TrendingUp,
  FileText,
} from "lucide-react";
import { useFees } from "../../../store/FeeContext";

// Components
import FeeInvoiceTable from "../components/FeeInvoiceTable";
import InvoiceDrawer from "../components/InvoiceDrawer";
import ConfirmDialog from "../../../components/common/ConfirmDialog";

const FeeInvoicesListPage = () => {
  const { getAllInvoices, addInvoice, updateInvoiceStatus, deleteInvoice } =
    useFees();
  const invoices = getAllInvoices();

  // State
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  // Dialog & Print State
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [invoicesToPrint, setInvoicesToPrint] = useState([]);

  // Formatters
  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      maximumFractionDigits: 0,
    }).format(amount);
  const formatDate = (value) =>
    !value
      ? "-"
      : new Date(value).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        });

  // --- Handlers ---

  // 1. Delete Handler
  const confirmDelete = () => {
    // Delete every selected ID
    selectedIds.forEach((id) => {
      deleteInvoice(id);
    });
    setSelectedIds([]); // Clear selection
    setIsDeleteDialogOpen(false); // Close modal
  };

  // 2. Print Handler
  const handlePrint = (invoiceList) => {
    setInvoicesToPrint(invoiceList); // Pass Array of invoices
    setTimeout(() => {
      window.print();
    }, 500);
  };

  const handleBulkPrint = () => {
    // Find full invoice objects matching selected IDs
    const selectedInvoices = invoices.filter((inv) =>
      selectedIds.includes(inv.id)
    );
    handlePrint(selectedInvoices);
  };

  const toggleStatus = (id, currentStatus) => {
    updateInvoiceStatus(id, currentStatus === "Paid" ? "Unpaid" : "Paid");
  };

  // Stats
  const stats = useMemo(() => {
    const paid = invoices.filter((i) => i.status === "Paid");
    return {
      total: invoices.length,
      collected: paid.reduce((sum, i) => sum + Number(i.amount), 0),
      pending:
        invoices.reduce((sum, i) => sum + Number(i.amount), 0) -
        paid.reduce((sum, i) => sum + Number(i.amount), 0),
      rate:
        invoices.length > 0
          ? Math.round((paid.length / invoices.length) * 100)
          : 0,
    };
  }, [invoices]);

  return (
    // Responsive Padding: p-4 on mobile, p-6 on desktop
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500 relative p-4 md:p-6">
      
      {/* --- INVISIBLE PRINT CONTAINER --- */}
      {invoicesToPrint.length > 0 && (
        <div className="hidden print:block fixed inset-0 bg-white z-[9999]">
          {invoicesToPrint.map((invoice) => (
            // 👇 'break-after-page' is CRITICAL for multi-page printing
            <div key={invoice.id} className="break-after-page min-h-screen">
              <PrintTemplate
                invoice={invoice}
                formatMoney={formatMoney}
                formatDate={formatDate}
              />
            </div>
          ))}
        </div>
      )}

      {/* --- CONFIRM DIALOG --- */}
      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Invoices"
        message={`Are you sure you want to delete ${selectedIds.length} invoice(s)?`}
        isDangerous={true}
      />

      {/* Header: Stack on very small screens, row on others */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Financial Overview
          </h1>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button
            onClick={() => setIsCreateOpen(true)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors shadow-sm"
          >
            <Plus size={16} /> New Invoice
          </button>
        </div>
      </div>

      {/* Stats: 1 col mobile, 2 col tablet, 4 col desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 print:hidden">
        <StatCard
          title="Total Revenue"
          value={formatMoney(stats.collected)}
          icon={CreditCard}
          color="text-emerald-600"
          bg="bg-emerald-50"
        />
        <StatCard
          title="Pending"
          value={formatMoney(stats.pending)}
          icon={AlertCircle}
          color="text-amber-600"
          bg="bg-amber-50"
        />
        <StatCard
          title="Collection Rate"
          value={`${stats.rate}%`}
          icon={TrendingUp}
          color="text-indigo-600"
          bg="bg-indigo-50"
        />
        <StatCard
          title="Total Invoices"
          value={stats.total}
          icon={FileText}
          color="text-slate-600"
          bg="bg-slate-100"
        />
      </div>

      {/* Table Container - Ensure Horizontal Scroll on Mobile */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden print:hidden">
        <div className="overflow-x-auto">
          <FeeInvoiceTable
            invoices={invoices}
            formatMoney={formatMoney}
            formatDate={formatDate}
            onToggleStatus={toggleStatus}
            selectedIds={selectedIds}
            onSelectionChange={setSelectedIds}
            onBulkDelete={() => setIsDeleteDialogOpen(true)} // Open Dialog
            onBulkPrint={handleBulkPrint} // Trigger Bulk Print
            onPrint={(inv) => handlePrint([inv])} // Trigger Single Print
          />
        </div>
      </div>

      {/* Drawer */}
      <InvoiceDrawer
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={addInvoice}
        formatMoney={formatMoney}
      />
    </div>
  );
};

// --- Helper Components ---
const StatCard = ({ title, value, icon: Icon, color, bg }) => (
  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex justify-between items-start transition-all hover:shadow-md">
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">{title}</p>
      <h3 className="text-2xl font-bold mt-1 text-slate-800">{value}</h3>
    </div>
    <div className={`p-3 rounded-xl ${bg} ${color}`}>
      <Icon size={20} />
    </div>
  </div>
);

// PRINT TEMPLATE (Optimized for A4 paper)
const PrintTemplate = ({ invoice, formatMoney, formatDate }) => {
  const lineItems = invoice.lineItems || [];
  const hasItems = lineItems.length > 0;

  return (
    <div className="w-full max-w-[210mm] mx-auto bg-white p-8 md:p-12 h-full font-sans text-slate-900">
      {/* 1. HEADER */}
      <div className="flex justify-between items-start border-b-2 border-slate-900 pb-8 mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-indigo-700 tracking-tight">
            INVOICE
          </h1>
          <span className="text-slate-500 font-medium">#{invoice.id}</span>
          <div
            className={`mt-2 inline-block px-3 py-1 rounded border-2 text-sm font-bold uppercase ${
              invoice.status === "Paid"
                ? "border-emerald-500 text-emerald-600"
                : "border-red-400 text-red-500"
            }`}
          >
            {invoice.status}
          </div>
        </div>
        <div className="text-right">
          <h2 className="text-xl font-bold text-slate-900">
            Springfield High School
          </h2>
          <p className="text-sm text-slate-500">123 Education Lane</p>
          <p className="text-sm text-slate-500">Knowledge City</p>
        </div>
      </div>

      {/* 2. BILL TO & DATES */}
      <div className="grid grid-cols-2 gap-10 mb-10">
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase mb-2">
            Bill To
          </h3>
          <p className="text-lg font-bold text-slate-900">
            Student ID: {invoice.studentId}
          </p>
          <p className="text-slate-600 text-sm mt-1">{invoice.month}</p>
        </div>
        <div className="text-right">
          <h3 className="text-xs font-bold text-slate-400 uppercase mb-2">
            Dates
          </h3>
          <div className="flex justify-between md:justify-end gap-8">
            <div className="text-right">
              <p className="text-xs text-slate-500">Issue Date</p>
              <p className="font-semibold">{formatDate(new Date())}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500">Due Date</p>
              <p className="font-semibold text-red-600">
                {formatDate(invoice.dueDate)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. DETAILED FEE TABLE */}
      <div className="mb-10 min-h-[200px]">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-900 text-white">
              <th className="py-3 px-4 text-left text-xs font-bold uppercase rounded-l w-16">
                No.
              </th>
              <th className="py-3 px-4 text-left text-xs font-bold uppercase">
                Fee Description
              </th>
              <th className="py-3 px-4 text-right text-xs font-bold uppercase rounded-r w-32">
                Amount
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {hasItems ? (
              // Case A: Specific items
              lineItems.map((item, index) => (
                <tr key={index}>
                  <td className="py-4 px-4 text-slate-400 text-sm font-medium">
                    {String(index + 1).padStart(2, "0")}
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-bold text-slate-800 text-sm">
                      {item.type || "Fee"}
                    </p>
                    {item.desc && (
                      <p className="text-xs text-slate-500 mt-0.5">
                        {item.desc}
                      </p>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right text-slate-900 font-bold">
                    {formatMoney(Number(item.amount))}
                  </td>
                </tr>
              ))
            ) : (
              // Case B: Fallback
              <tr>
                <td className="py-4 px-4 text-slate-400 text-sm font-medium">
                  01
                </td>
                <td className="py-4 px-4">
                  <p className="font-bold text-slate-800 text-sm">
                    Consolidated Fee
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {invoice.month}
                  </p>
                </td>
                <td className="py-4 px-4 text-right text-slate-900 font-bold">
                  {formatMoney(invoice.amount)}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 4. TOTALS */}
      <div className="flex justify-end mb-16">
        <div className="w-1/2 bg-slate-50 rounded-lg p-6 border border-slate-100">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-slate-500">Subtotal</span>
            <span className="font-medium text-slate-900">
              {formatMoney(invoice.amount)}
            </span>
          </div>
          <div className="flex justify-between items-center border-t border-slate-200 pt-2 mt-2">
            <span className="text-lg font-bold text-slate-900">Total Due</span>
            <span className="text-2xl font-extrabold text-indigo-700">
              {formatMoney(invoice.amount)}
            </span>
          </div>
        </div>
      </div>

      {/* 5. FOOTER / SIGNATURE */}
      <div className="mt-auto pt-8 border-t border-slate-200 flex justify-between items-end">
        <div className="text-xs text-slate-400 italic">
          * This is a computer generated invoice.
        </div>
        <div className="text-center">
          <div className="border-b border-slate-400 w-48 mb-2"></div>
          <p className="text-xs font-bold uppercase text-slate-500">
            Authorized Signature
          </p>
        </div>
      </div>
    </div>
  );
};

export default FeeInvoicesListPage;