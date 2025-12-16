import React, { useState, useMemo } from "react";
import {
  Book,
  Trash2,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Download,
  Layers,
  X,
  CheckCircle2,
  BookOpen,
} from "lucide-react";

// Components
import Button from "../../../components/ui/Button";
import Checkbox from "../../../components/ui/Checkbox";
import ConfirmDialog from "../../../components/common/ConfirmDialog";
import Breadcrumbs from "../../../components/common/Breadcrumbs";

// Context
import { useSubjects } from "../../../store/SubjectContext";

const SubjectsListPage = () => {
  const { subjects, addSubject, deleteSubject } = useSubjects();

  // State
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [deleteId, setDeleteId] = useState(null); // Single Delete
  const [isBulkDelete, setIsBulkDelete] = useState(false); // Bulk Delete
  const [isAddOpen, setIsAddOpen] = useState(false); // Drawer State

  // --- STATS ---
  const stats = useMemo(
    () => ({
      total: subjects.length,
      theory: subjects.filter((s) => s.type === "Theory").length,
      practical: subjects.filter((s) => s.type === "Practical").length,
    }),
    [subjects]
  );

  // --- FILTERING ---
  const filteredSubjects = subjects.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- SELECTION LOGIC (FIXED) ---
  const isAllSelected =
    filteredSubjects.length > 0 &&
    selectedIds.length === filteredSubjects.length;

  const handleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIds([]); // Uncheck all
    } else {
      setSelectedIds(filteredSubjects.map((s) => s.id)); // Check all
    }
  };

  const handleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // --- DELETE LOGIC ---
  const confirmDelete = () => {
    if (isBulkDelete) {
      selectedIds.forEach((id) => deleteSubject(id));
      setSelectedIds([]);
      setIsBulkDelete(false);
    } else if (deleteId) {
      deleteSubject(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 animate-in fade-in duration-500 font-sans relative">
      {/* 1. BREADCRUMBS */}
      <Breadcrumbs
        items={[
          { label: "Dashboard", path: "/dashboard" },
          { label: "Academic", path: "#" },
          { label: "Subjects", active: true },
        ]}
      />

      {/* 2. HERO STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-indigo-600 to-blue-600 rounded-3xl p-8 text-white shadow-xl shadow-blue-200 relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-indigo-100 text-xs font-bold uppercase tracking-widest mb-1">
              Total Subjects
            </p>
            <h2 className="text-5xl font-black tracking-tighter">
              {stats.total}
            </h2>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-[60px] opacity-20"></div>
        </div>
        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">
            Theory Based
          </p>
          <h2 className="text-4xl font-bold text-slate-900">{stats.theory}</h2>
        </div>
        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">
            Practical / Labs
          </p>
          <h2 className="text-4xl font-bold text-purple-600">
            {stats.practical}
          </h2>
        </div>
      </div>

      {/* 3. ACTIONS BAR */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm sticky top-4 z-20 backdrop-blur-xl bg-white/90">
        <div className="relative w-full md:w-96 group pl-2">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-indigo-500 transition-colors" />
          <input
            type="text"
            placeholder="Search subject code or name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-transparent border-none text-sm font-bold text-slate-700 focus:ring-0 placeholder:text-slate-400"
          />
        </div>
        <div className="flex gap-2 p-1 w-full md:w-auto">
          {selectedIds.length > 0 ? (
            <button
              onClick={() => setIsBulkDelete(true)}
              className="flex-1 md:flex-none px-5 py-2.5 bg-rose-50 text-rose-600 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-rose-100 transition-all animate-in fade-in"
            >
              <Trash2 size={18} /> Delete ({selectedIds.length})
            </button>
          ) : (
            <button
              onClick={() => setIsAddOpen(true)}
              className="flex-1 md:flex-none px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-800 shadow-lg shadow-slate-200 transition-all active:scale-95"
            >
              <Plus size={18} /> Add Subject
            </button>
          )}
        </div>
      </div>

      {/* 4. TABLE */}
      <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-200 text-[11px] uppercase text-slate-500 font-bold tracking-wider">
              <th className="pl-8 py-5 w-16">
                <Checkbox checked={isAllSelected} onChange={handleSelectAll} />
              </th>
              <th className="px-6 py-5">Code</th>
              <th className="px-6 py-5">Subject Name</th>
              <th className="px-6 py-5">Type</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredSubjects.map((sub) => {
              const isSelected = selectedIds.includes(sub.id);
              return (
                <tr
                  key={sub.id}
                  className={`transition-colors group ${
                    isSelected ? "bg-indigo-50/30" : "hover:bg-slate-50/80"
                  }`}
                >
                  <td className="pl-8 py-5">
                    <Checkbox
                      checked={isSelected}
                      onChange={() => handleSelectRow(sub.id)}
                    />
                  </td>
                  <td className="px-6 py-5 font-mono text-sm font-bold text-indigo-600">
                    {sub.code}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-100 text-slate-500 rounded-lg group-hover:bg-white group-hover:shadow-sm transition-all">
                        <Book size={16} />
                      </div>
                      <span className="font-bold text-slate-900 text-sm">
                        {sub.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold border ${
                        sub.type === "Practical"
                          ? "bg-purple-50 text-purple-700 border-purple-100"
                          : "bg-emerald-50 text-emerald-700 border-emerald-100"
                      }`}
                    >
                      {sub.type}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button
                      onClick={() => setDeleteId(sub.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all shadow-sm opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* --- ADD SUBJECT DRAWER --- */}
      <AddSubjectDrawer
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAdd={addSubject}
      />

      {/* --- CONFIRM DIALOG --- */}
      <ConfirmDialog
        isOpen={!!deleteId || isBulkDelete}
        onClose={() => {
          setDeleteId(null);
          setIsBulkDelete(false);
        }}
        onConfirm={confirmDelete}
        title={
          isBulkDelete
            ? `Delete ${selectedIds.length} Subjects?`
            : "Delete Subject?"
        }
        message="This action cannot be undone."
        confirmText="Yes, Delete"
        variant="danger"
      />
    </div>
  );
};

// --- PRO DRAWER COMPONENT ---
const AddSubjectDrawer = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    type: "Theory",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
    setFormData({ name: "", code: "", type: "Theory" });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity animate-in fade-in"
        onClick={onClose}
      />
      <div className="relative w-full max-w-lg bg-white h-full shadow-2xl p-8 animate-in slide-in-from-right duration-300 flex flex-col">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Add Subject</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 flex-1">
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase ml-1 block mb-2">
              Subject Name
            </label>
            <div className="relative">
              <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                required
                placeholder="e.g. Mathematics"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full bg-slate-50 border-none rounded-xl px-4 py-3.5 pl-12 font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500 uppercase ml-1 block mb-2">
              Subject Code
            </label>
            <div className="relative">
              <Layers className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                required
                placeholder="e.g. MATH-101"
                value={formData.code}
                onChange={(e) =>
                  setFormData({ ...formData, code: e.target.value })
                }
                className="w-full bg-slate-50 border-none rounded-xl px-4 py-3.5 pl-12 font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none uppercase"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500 uppercase ml-1 block mb-2">
              Type
            </label>
            <div className="grid grid-cols-2 gap-3">
              {["Theory", "Practical"].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({ ...formData, type })}
                  className={`py-3 rounded-xl text-sm font-bold border transition-all ${
                    formData.type === type
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </form>

        <button
          onClick={handleSubmit}
          className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-xl flex items-center justify-center gap-2"
        >
          <CheckCircle2 size={20} /> Save Subject
        </button>
      </div>
    </div>
  );
};

export default SubjectsListPage;
