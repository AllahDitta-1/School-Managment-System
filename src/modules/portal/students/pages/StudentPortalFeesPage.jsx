import React, { useMemo, useState } from "react";
import {
  Download,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  Wallet,
  Building2,
  Printer,
  Loader2,
  Scissors,
} from "lucide-react";

// Import Contexts
import { useAuth } from "../../../../store/AuthContext";
import { useFees } from "../../../../store/FeeContext"; // <--- IMPORT THIS

const StudentPortalFeesPage = () => {
  const { user } = useAuth();

  // --- CONNECT TO SHARED CONTEXT ---
  const { getAllInvoices } = useFees(); // Get function from Context
  const allInvoices = getAllInvoices(); // Get the shared data list

  // Print States
  const [printData, setPrintData] = useState(null);
  const [printType, setPrintType] = useState(null);

  // Identify Student (In real app, this comes from login)
  const studentId = user?.id || "2024001";
  const studentName = user?.name || "John Doe";

  // --- FILTER: Only show this student's invoices ---
  // This auto-updates when Admin changes the main list!
  const myInvoices = useMemo(() => {
    return allInvoices.filter(
      (inv) => String(inv.studentId) === String(studentId)
    );
  }, [allInvoices, studentId]);

  // --- STATS ---
  const stats = useMemo(() => {
    const totalDue = myInvoices
      .filter((i) => i.status !== "Paid")
      .reduce((acc, curr) => acc + Number(curr.amount), 0);

    const lastPayment = myInvoices
      .filter((i) => i.status === "Paid")
      .sort((a, b) => new Date(b.paidDate) - new Date(a.paidDate))[0];

    return { totalDue, lastPayment };
  }, [myInvoices]);

  const formatPKR = (amount) =>
    new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      maximumFractionDigits: 0,
    }).format(amount);

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // --- HANDLERS ---
  const handlePrintChallan = (invoice) => {
    setPrintData(invoice);
    setPrintType("challan");
    setTimeout(() => window.print(), 100);
  };

  const handleDownloadReceipt = (invoice) => {
    setPrintData(invoice);
    setPrintType("receipt");
    setTimeout(() => window.print(), 100);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      {/* --- PRINT TEMPLATE OVERLAY --- */}
      {printData && (
        <div className="hidden print:block fixed inset-0 bg-white z-[9999] p-4">
          {printType === "challan" ? (
            <ChallanTemplate
              invoice={printData}
              student={{ name: studentName, id: studentId, class: "10-A" }}
              formatPKR={formatPKR}
              formatDate={formatDate}
            />
          ) : (
            <ReceiptTemplate
              invoice={printData}
              studentName={studentName}
              studentId={studentId}
              formatPKR={formatPKR}
              formatDate={formatDate}
            />
          )}
        </div>
      )}

      {/* --- HEADER --- */}
      <div className="flex justify-between items-end border-b border-slate-200 pb-5 print:hidden">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Fee Portal
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Real-time status updated by Admin.
          </p>
        </div>
      </div>

      {/* --- OVERVIEW CARDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print:hidden">
        <div className="md:col-span-2 bg-slate-900 rounded-xl p-6 text-white shadow-lg relative overflow-hidden flex flex-col justify-between">
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">
                Total Outstanding
              </p>
              <h2 className="text-4xl font-bold tracking-tight text-white">
                {formatPKR(stats.totalDue)}
              </h2>
            </div>
            {stats.totalDue > 0 ? (
              <span className="bg-rose-500/20 text-rose-200 border border-rose-500/30 px-3 py-1 rounded-md text-xs font-bold flex items-center">
                <AlertCircle size={14} className="mr-1.5" /> Unpaid Dues
              </span>
            ) : (
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-md text-xs font-bold flex items-center">
                <CheckCircle2 size={14} className="mr-1.5" /> All Clear
              </span>
            )}
          </div>
          <div className="mt-8 pt-6 border-t border-slate-700/50 flex justify-between items-center">
            <div>
              <p className="text-slate-400 text-xs">Last Payment Recorded</p>
              <p className="font-medium text-white text-sm mt-0.5">
                {stats.lastPayment
                  ? `${formatPKR(stats.lastPayment.amount)} on ${formatDate(
                      stats.lastPayment.paidDate
                    )}`
                  : "No payments yet"}
              </p>
            </div>
          </div>
          <Wallet className="absolute -top-4 -right-4 text-white opacity-5 w-32 h-32" />
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
              <Building2 size={20} />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Payment Info</h3>
          </div>
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <span className="block font-semibold text-slate-700">
                  Office Hours
                </span>
                <span className="text-slate-500">
                  Mon - Fri: 08:00 AM - 02:00 PM
                </span>
              </div>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg text-xs text-slate-500">
              Please pay at the admin counter to update status.
            </div>
          </div>
        </div>
      </div>

      {/* --- HISTORY TABLE --- */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden print:hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
          <FileText size={18} className="text-slate-400" />
          <h3 className="font-bold text-slate-800 text-sm">Invoice History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-white text-slate-500 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 w-1/3">Description</th>
                <th className="px-6 py-3">Due Date</th>
                <th className="px-6 py-3">Amount</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myInvoices.map((inv) => (
                <tr
                  key={inv.id}
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-100 text-slate-500 rounded-lg">
                        <FileText size={16} />
                      </div>
                      <div>
                        <span className="block font-bold text-slate-800">
                          {inv.month}
                        </span>
                        <span className="block text-xs text-slate-400 font-mono mt-0.5">
                          #{inv.id}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 font-medium">
                    {formatDate(inv.dueDate)}
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-900">
                    {formatPKR(inv.amount)}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={inv.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    {inv.status === "Paid" ? (
                      <button
                        onClick={() => handleDownloadReceipt(inv)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-md transition-colors ml-auto"
                      >
                        <Download size={14} /> Receipt
                      </button>
                    ) : (
                      <button
                        onClick={() => handlePrintChallan(inv)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 px-3 py-1.5 rounded-md transition-colors shadow-sm"
                      >
                        <Printer size={14} /> Challan
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {myInvoices.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- COPY & PASTE THE SAME 'StatusBadge', 'ChallanTemplate', and 'ReceiptTemplate' from previous response ---
// (I am omitting them here to save space, but they must be included in the file)

const StatusBadge = ({ status }) => {
  const configs = {
    Paid: {
      color: "bg-emerald-50 text-emerald-700 border-emerald-100",
      icon: CheckCircle2,
    },
    Unpaid: {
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
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold border ${config.color}`}
    >
      <Icon size={12} strokeWidth={2.5} /> {status}
    </span>
  );
};

const ChallanTemplate = ({ invoice, student, formatPKR, formatDate }) => {
  const copies = ["Bank Copy", "School Copy", "Student Copy"];
  return (
    <div className="flex flex-row justify-between h-full gap-4 w-full font-sans">
      {copies.map((copyType, index) => (
        <div
          key={index}
          className="flex-1 border border-slate-800 p-4 text-[10px] relative flex flex-col justify-between"
          style={{ minHeight: "90vh" }}
        >
          <div className="text-center border-b border-slate-300 pb-2 mb-2">
            <h2 className="text-lg font-bold text-slate-900 uppercase">
              Springfield High
            </h2>
            <p className="text-slate-500">123 Education Lane, Lahore</p>
            <p className="font-bold mt-1 text-xs bg-slate-100 py-1">
              {copyType}
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between border-b border-dotted pb-1">
              <span>Challan No:</span>
              <span className="font-bold">{invoice.id}</span>
            </div>
            <div className="flex justify-between border-b border-dotted pb-1">
              <span>Due Date:</span>
              <span className="font-bold text-red-600">
                {formatDate(invoice.dueDate)}
              </span>
            </div>
            <div className="mt-4 bg-slate-50 p-2 rounded">
              <p>
                <strong>Name:</strong> {student.name}
              </p>
              <p>
                <strong>ID:</strong> {student.id}
              </p>
            </div>
            <div className="mt-4">
              <table className="w-full text-left">
                <tr className="bg-slate-100">
                  <th className="p-1">Desc</th>
                  <th className="p-1 text-right">Amt</th>
                </tr>
                <tr>
                  <td className="p-1 border-b">{invoice.month}</td>
                  <td className="p-1 border-b text-right">
                    {formatPKR(invoice.amount)}
                  </td>
                </tr>
                <tr className="font-bold">
                  <td className="p-1">Total</td>
                  <td className="p-1 text-right">
                    {formatPKR(invoice.amount)}
                  </td>
                </tr>
              </table>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-300 text-center">
            <p className="text-[8px] text-slate-400">Generated by SchoolMS</p>
          </div>
          {index < 2 && (
            <div className="absolute top-0 -right-2 h-full border-r-2 border-dashed border-slate-300 flex flex-col justify-center items-center">
              <Scissors size={12} className="rotate-90 text-slate-400" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const ReceiptTemplate = ({
  invoice,
  studentName,
  studentId,
  formatPKR,
  formatDate,
}) => {
  return (
    <div className="max-w-2xl mx-auto border-2 border-slate-800 p-8 font-sans relative">
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
        <span className="text-9xl font-black text-slate-400 -rotate-12">
          PAID
        </span>
      </div>
      <div className="text-center border-b-2 border-slate-800 pb-6 mb-6">
        <h1 className="text-3xl font-bold text-slate-900">PAYMENT RECEIPT</h1>
        <p className="text-slate-500">Springfield High School</p>
      </div>
      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase">
            Received From
          </p>
          <p className="text-lg font-bold text-slate-900 mt-1">{studentName}</p>
          <p className="text-sm text-slate-600">ID: {studentId}</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold text-slate-400 uppercase">
            Payment Details
          </p>
          <p className="text-sm mt-1">
            <strong>Receipt #:</strong> {invoice.id}
          </p>
          <p className="text-sm">
            <strong>Paid Date:</strong> {formatDate(invoice.paidDate)}
          </p>
        </div>
      </div>
      <table className="w-full mb-8">
        <thead className="bg-slate-100">
          <tr>
            <th className="p-3 text-left">Description</th>
            <th className="p-3 text-right">Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="p-3 border-b">{invoice.month}</td>
            <td className="p-3 border-b text-right font-mono">
              {formatPKR(invoice.amount)}
            </td>
          </tr>
          <tr>
            <td className="p-3 font-bold text-right">Total Paid</td>
            <td className="p-3 text-right font-bold font-mono bg-emerald-50 text-emerald-700">
              {formatPKR(invoice.amount)}
            </td>
          </tr>
        </tbody>
      </table>
      <div className="text-center pt-8">
        <p className="text-sm font-bold text-slate-900">
          Thank you for your payment!
        </p>
      </div>
    </div>
  );
};

export default StudentPortalFeesPage;
