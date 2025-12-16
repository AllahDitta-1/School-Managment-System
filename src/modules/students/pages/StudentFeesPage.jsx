import React, { useState, useMemo } from "react";
import {
  CreditCard,
  Download,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  Wallet,
  X,
  ArrowRight,
  Printer,
} from "lucide-react";
import Button from "../../../components/ui/Button"; // Assuming you have this

// --- INITIAL DATA ---
const INITIAL_RECORDS = [
  {
    id: "INV-001",
    title: "Annual Admission Fee",
    amount: 15000,
    dueDate: "2024-04-10",
    status: "Paid",
    paidDate: "2024-04-05",
    method: "Bank Transfer",
  },
  {
    id: "INV-002",
    title: "Tuition Fee - Term 1",
    amount: 8500,
    dueDate: "2024-05-10",
    status: "Paid",
    paidDate: "2024-05-08",
    method: "Cash",
  },
  {
    id: "INV-003",
    title: "Transport Fee - Term 1",
    amount: 4000,
    dueDate: "2024-05-10",
    status: "Paid",
    paidDate: "2024-05-08",
    method: "Cash",
  },
  {
    id: "INV-004",
    title: "Tuition Fee - Term 2",
    amount: 8500,
    dueDate: "2024-09-10",
    status: "Overdue",
    paidDate: null,
    method: null,
  },
  {
    id: "INV-005",
    title: "Lab Charges",
    amount: 2500,
    dueDate: "2024-09-15",
    status: "Pending",
    paidDate: null,
    method: null,
  },
];

const StudentFeesTab = () => {
  const [invoices, setInvoices] = useState(INITIAL_RECORDS);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  // --- Calculate Totals Dynamically ---
  const stats = useMemo(() => {
    const total = invoices.reduce((sum, item) => sum + item.amount, 0);
    const paid = invoices
      .filter((item) => item.status === "Paid")
      .reduce((sum, item) => sum + item.amount, 0);
    const balance = total - paid;
    const progress = total > 0 ? Math.round((paid / total) * 100) : 0;

    return { total, paid, balance, progress };
  }, [invoices]);

  // --- Handlers ---
  const handlePaymentComplete = (paidInvoiceIds, method) => {
    setInvoices((prev) =>
      prev.map((inv) => {
        if (paidInvoiceIds.includes(inv.id)) {
          return {
            ...inv,
            status: "Paid",
            paidDate: new Date().toISOString(),
            method: method,
          };
        }
        return inv;
      })
    );
    setIsPaymentOpen(false);
  };

  const handlePrintStatement = () => {
    window.print();
  };

  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* --- HIDDEN PRINT AREA --- */}
      <div className="hidden print:block fixed inset-0 bg-white z-[9999] p-10 text-black">
        <h1 className="text-2xl font-bold mb-4">Fee Statement</h1>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-black">
              <th className="py-2">Invoice</th>
              <th className="py-2">Date</th>
              <th className="py-2">Amount</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id} className="border-b border-gray-300">
                <td className="py-2">{inv.title}</td>
                <td className="py-2">
                  {new Date(inv.dueDate).toLocaleDateString()}
                </td>
                <td className="py-2">{formatMoney(inv.amount)}</td>
                <td className="py-2">{inv.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- 1. FINANCIAL SUMMARY CARD --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 print:hidden">
        {/* Wallet Card */}
        <div className="lg:col-span-2 bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden shadow-xl shadow-slate-200">
          <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">
                Outstanding Balance
              </p>
              <h3 className="text-4xl font-bold tracking-tight text-white">
                {formatMoney(stats.balance)}
              </h3>
              <p className="text-slate-400 text-sm mt-2 flex items-center gap-2">
                <AlertCircle size={14} className="text-amber-400" />
                {invoices.filter((r) => r.status !== "Paid").length} invoices
                pending
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">
                Total Paid
              </p>
              <h3 className="text-2xl font-bold text-emerald-400">
                {formatMoney(stats.paid)}
              </h3>
              <p className="text-slate-500 text-xs mt-1">
                of {formatMoney(stats.total)} total
              </p>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex justify-between text-xs font-medium text-slate-400 mb-2">
              <span>Payment Progress</span>
              <span>{stats.progress}%</span>
            </div>
            <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-1000 ease-out"
                style={{ width: `${stats.progress}%` }}
              ></div>
            </div>
          </div>

          <div className="absolute top-0 right-0 p-6 opacity-10">
            <Wallet size={120} />
          </div>
        </div>

        {/* Action Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-center items-center text-center">
          <div className="p-4 bg-indigo-50 text-indigo-600 rounded-full mb-4">
            <CreditCard size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Make Payment</h3>
          <p className="text-sm text-slate-500 mt-1 mb-6">
            Record a cash payment or initiate online transaction.
          </p>
          <button
            onClick={() => setIsPaymentOpen(true)}
            disabled={stats.balance === 0}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-200"
          >
            {stats.balance === 0 ? "All Dues Paid" : "Pay Now"}
          </button>
        </div>
      </div>

      {/* --- 2. HISTORY TABLE --- */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden print:hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Fee History</h3>
            <p className="text-xs text-slate-500 mt-1">
              Record of all invoices and receipts.
            </p>
          </div>
          <button
            onClick={handlePrintStatement}
            className="flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3 py-2 rounded-lg transition-colors"
          >
            <Printer size={14} /> Print Statement
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Invoice Details</th>
                <th className="px-6 py-4">Due Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Payment Info</th>
                <th className="px-6 py-4 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((record) => (
                <tr
                  key={record.id}
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-100 text-slate-500 rounded-lg">
                        <FileText size={16} />
                      </div>
                      <div>
                        <span className="block font-semibold text-slate-800">
                          {record.title}
                        </span>
                        <span className="block text-xs text-slate-400 font-mono">
                          {record.id}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 font-medium">
                    {new Date(record.dueDate).toLocaleDateString("en-US", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-900">
                    {formatMoney(record.amount)}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={record.status} />
                  </td>
                  <td className="px-6 py-4">
                    {record.status === "Paid" ? (
                      <div className="text-xs">
                        <span className="block text-slate-700 font-medium">
                          {record.method}
                        </span>
                        <span className="block text-slate-400">
                          {new Date(record.paidDate).toLocaleDateString()}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400 italic">
                        Not paid yet
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    {record.status === "Paid" && (
                      <button className="text-indigo-600 hover:text-indigo-800 p-2 hover:bg-indigo-50 rounded-lg transition-colors">
                        <Download size={16} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- PAYMENT MODAL --- */}
      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        unpaidInvoices={invoices.filter((i) => i.status !== "Paid")}
        onPay={handlePaymentComplete}
        formatMoney={formatMoney}
      />
    </div>
  );
};

// --- PAYMENT MODAL COMPONENT ---
const PaymentModal = ({
  isOpen,
  onClose,
  unpaidInvoices,
  onPay,
  formatMoney,
}) => {
  const [selectedIds, setSelectedIds] = useState([]);
  const [method, setMethod] = useState("Cash");
  const [isProcessing, setIsProcessing] = useState(false);

  // Auto-select all when opened
  React.useEffect(() => {
    if (isOpen) setSelectedIds(unpaidInvoices.map((i) => i.id));
  }, [isOpen, unpaidInvoices]);

  const toggleId = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const totalToPay = unpaidInvoices
    .filter((inv) => selectedIds.includes(inv.id))
    .reduce((sum, inv) => sum + inv.amount, 0);

  const handleConfirm = () => {
    if (selectedIds.length === 0) return;
    setIsProcessing(true);
    setTimeout(() => {
      onPay(selectedIds, method);
      setIsProcessing(false);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="bg-slate-900 px-6 py-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <CreditCard size={20} />
            <h3 className="font-bold">Record Payment</h3>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* List of Unpaid */}
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase mb-3">
              Select Invoices to Pay
            </p>
            <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
              {unpaidInvoices.map((inv) => (
                <div
                  key={inv.id}
                  onClick={() => toggleId(inv.id)}
                  className={`p-3 rounded-lg border cursor-pointer flex justify-between items-center transition-all ${
                    selectedIds.includes(inv.id)
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      {inv.title}
                    </p>
                    <p className="text-xs text-slate-500">
                      {new Date(inv.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-900">
                      {formatMoney(inv.amount)}
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        selectedIds.includes(inv.id)
                          ? "bg-indigo-600 border-indigo-600"
                          : "border-slate-300"
                      }`}
                    >
                      {selectedIds.includes(inv.id) && (
                        <CheckCircle2 size={12} className="text-white" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase mb-3">
              Payment Method
            </p>
            <div className="grid grid-cols-3 gap-2">
              {["Cash", "Card", "Bank Transfer"].map((m) => (
                <button
                  key={m}
                  onClick={() => setMethod(m)}
                  className={`py-2 rounded-lg text-sm font-bold border transition-all ${
                    method === m
                      ? "bg-slate-800 text-white border-slate-800"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Total & Action */}
          <div className="pt-4 border-t border-slate-100">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-slate-500 font-medium">
                Total Payable
              </span>
              <span className="text-2xl font-bold text-slate-900">
                {formatMoney(totalToPay)}
              </span>
            </div>
            <button
              onClick={handleConfirm}
              disabled={isProcessing || totalToPay === 0}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all flex justify-center items-center gap-2"
            >
              {isProcessing ? (
                "Processing..."
              ) : (
                <>
                  Confirm Payment <ArrowRight size={18} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- HELPER ---
const StatusBadge = ({ status }) => {
  const configs = {
    Paid: {
      color: "bg-emerald-50 text-emerald-700 border-emerald-100",
      icon: CheckCircle2,
    },
    Overdue: {
      color: "bg-rose-50 text-rose-700 border-rose-100",
      icon: AlertCircle,
    },
    Pending: {
      color: "bg-amber-50 text-amber-700 border-amber-100",
      icon: Clock,
    },
  };
  const config = configs[status] || configs["Pending"];
  const Icon = config.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border ${config.color}`}
    >
      <Icon size={12} strokeWidth={3} /> {status}
    </span>
  );
};

export default StudentFeesTab;
