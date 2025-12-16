import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Eye,
  Edit,
  Trash2,
  Filter,
  Download,
  UserPlus,
  CheckCircle2,
  X,
  User,
  Mail,
  Phone,
  Calendar,
  School,
  Shield,
  MapPin,
  CheckSquare,
  Square,
  ChevronRight,
} from "lucide-react";

import { useStudents } from "../../../store/StudentContext";
import ConfirmDialog from "../../../components/common/ConfirmDialog";

const StudentsListPage = () => {
  // 👇 Get deleteStudentsBulk here
  const { students, deleteStudent, deleteStudentsBulk, addStudent } =
    useStudents();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClass, setSelectedClass] = useState("All");
  const [selectedSection, setSelectedSection] = useState("All");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Selection & Delete State
  const [selectedIds, setSelectedIds] = useState([]);
  const [deleteId, setDeleteId] = useState(null);
  const [isBulkDeleteConfirm, setIsBulkDeleteConfirm] = useState(false);

  // Stats Logic
  const stats = useMemo(
    () => ({
      total: students.length,
      active: students.filter((s) => s.status !== "Inactive").length,
      new:
        students.filter(
          (s) =>
            new Date(s.admissionDate) >
            new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
        ).length || 12,
    }),
    [students]
  );

  // Filtering Logic
  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.rollNumber.includes(searchTerm);
    const matchesClass = selectedClass === "All" || s.class === selectedClass;
    const matchesSection =
      selectedSection === "All" || s.section === selectedSection;
    return matchesSearch && matchesClass && matchesSection;
  });

  // Handlers
  const handleSelectAll = () => {
    if (selectedIds.length === filteredStudents.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredStudents.map((s) => s.id));
    }
  };

  const handleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const isAllSelected =
    filteredStudents.length > 0 &&
    selectedIds.length === filteredStudents.length;

  const handleSingleDelete = (id) => setDeleteId(id);

  const handleBulkDeleteClick = () => {
    if (selectedIds.length > 0) setIsBulkDeleteConfirm(true);
  };

  // 👇 UPDATED CONFIRM LOGIC
  const confirmAction = () => {
    if (isBulkDeleteConfirm) {
      deleteStudentsBulk(selectedIds); // Use bulk function
      setSelectedIds([]);
      setIsBulkDeleteConfirm(false);
    } else if (deleteId) {
      deleteStudent(deleteId);
      setDeleteId(null);
    }
  };

  const cancelAction = () => {
    setDeleteId(null);
    setIsBulkDeleteConfirm(false);
  };

  const handleExportCSV = () => {
    const headers = [
      "Name,Roll Number,Class,Section,Parent Name,Phone,Email,Status",
    ];
    const rows = filteredStudents.map(
      (s) =>
        `"${s.name}",${s.rollNumber},${s.class},${s.section},"${s.parentName}",${s.phone},${s.email},Active`
    );
    const csvContent = [headers, ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Students_List.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-8 pb-12 animate-in fade-in duration-500 font-sans relative">
      {/* 1. HERO CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-indigo-600 to-violet-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-200 relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-indigo-100 text-xs font-bold uppercase tracking-widest mb-1">
              Total Students
            </p>
            <h2 className="text-6xl font-black tracking-tighter">
              {stats.total}
            </h2>
          </div>
          <div className="absolute -right-6 -bottom-6 w-48 h-48 bg-white/10 rounded-full blur-[60px] group-hover:scale-110 transition-transform duration-700"></div>
        </div>
        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm group hover:border-emerald-200 transition-colors">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">
            Active Now
          </p>
          <h2 className="text-5xl font-black text-emerald-600">
            {stats.active}
          </h2>
        </div>
        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col justify-center gap-3">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold text-sm shadow-lg shadow-slate-200 transition-all flex items-center justify-center gap-2 transform active:scale-95"
          >
            <UserPlus size={18} /> Add New Student
          </button>

          {selectedIds.length > 0 ? (
            <button
              onClick={handleBulkDeleteClick}
              className="w-full py-3.5 bg-red-50 border border-red-200 hover:bg-red-100 text-red-600 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 animate-in fade-in"
            >
              <Trash2 size={18} /> Delete ({selectedIds.length}) Selected
            </button>
          ) : (
            <button
              onClick={handleExportCSV}
              className="w-full py-3.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2"
            >
              <Download size={18} /> Export List
            </button>
          )}
        </div>
      </div>

      {/* 2. FILTERS */}
      <div className="bg-white p-2 pl-4 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between sticky top-4 z-20 backdrop-blur-xl bg-white/80">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-indigo-500 transition-colors" />
          <input
            type="text"
            placeholder="Search by name, roll no..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-transparent border-none text-sm font-bold text-slate-700 focus:ring-0 placeholder:font-medium placeholder:text-slate-400"
          />
        </div>
        <div className="flex gap-2 p-1">
          <SelectFilter
            value={selectedClass}
            onChange={setSelectedClass}
            options={["All", "10", "9", "8"]}
            label="Class"
          />
          <SelectFilter
            value={selectedSection}
            onChange={setSelectedSection}
            options={["All", "A", "B", "C"]}
            label="Sec"
          />
        </div>
      </div>

      {/* 3. TABLE */}
      <div className="bg-white border border-slate-200 rounded-[2rem] shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-200 text-[11px] uppercase text-slate-500 font-bold tracking-wider">
              <th className="pl-8 py-5 w-16">
                <button
                  onClick={handleSelectAll}
                  className="text-slate-400 hover:text-indigo-600 transition-colors"
                >
                  {isAllSelected ? (
                    <CheckSquare size={20} className="text-indigo-600" />
                  ) : (
                    <Square size={20} />
                  )}
                </button>
              </th>
              <th className="px-6 py-5">Profile</th>
              <th className="px-6 py-5">Roll No</th>
              <th className="px-6 py-5">Class</th>
              <th className="px-6 py-5">Parent</th>
              <th className="px-6 py-5">Status</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredStudents.map((student) => {
              const isSelected = selectedIds.includes(student.id);
              return (
                <tr
                  key={student.id}
                  className={`transition-colors group ${
                    isSelected ? "bg-indigo-50/30" : "hover:bg-slate-50/80"
                  }`}
                >
                  <td className="pl-8 py-5">
                    <button
                      onClick={() => handleSelectRow(student.id)}
                      className="text-slate-400 hover:text-indigo-600 transition-colors"
                    >
                      {isSelected ? (
                        <CheckSquare size={20} className="text-indigo-600" />
                      ) : (
                        <Square size={20} />
                      )}
                    </button>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-lg border-2 border-white shadow-md shadow-indigo-100">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">
                          {student.name}
                        </p>
                        <p className="text-xs text-slate-500 font-medium">
                          {student.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 font-mono text-sm font-bold text-slate-600">
                    #{student.rollNumber}
                  </td>
                  <td className="px-6 py-5">
                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-lg text-xs font-bold border border-slate-200">
                      {student.class} - {student.section}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="text-xs">
                      <p className="font-bold text-slate-800">
                        {student.parentName}
                      </p>
                      <p className="text-slate-500">{student.phone}</p>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-sm shadow-emerald-100/50">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      Active
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/students/${student.id}`}
                        className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                      >
                        <Eye size={18} />
                      </Link>
                      <Link
                        to={`/students/${student.id}/edit`}
                        className="p-2.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all"
                      >
                        <Edit size={18} />
                      </Link>
                      <button
                        onClick={() => handleSingleDelete(student.id)}
                        className="p-2.5 text-slate-400 hover:text-white hover:bg-red-500 rounded-xl transition-all shadow-sm hover:shadow-red-200"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <AddStudentDrawer
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={addStudent}
      />

      <ConfirmDialog
        isOpen={!!deleteId || isBulkDeleteConfirm}
        onClose={cancelAction}
        onConfirm={confirmAction}
        title={
          isBulkDeleteConfirm
            ? `Delete ${selectedIds.length} Students?`
            : "Delete Student?"
        }
        message="This action cannot be undone."
        confirmText="Yes, Delete"
        variant="danger"
      />
    </div>
  );
};

// ... Helper Components (SelectFilter, AddStudentDrawer, InputGroup) remain same ...
// ... Copy them from previous responses if needed, or I can paste them again if you want the full file.
const SelectFilter = ({ value, onChange, options, label }) => (
  <div className="relative">
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="appearance-none pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer transition-colors"
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {label}: {opt}
        </option>
      ))}
    </select>
    <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-3 h-3 rotate-90 pointer-events-none" />
  </div>
);

const AddStudentDrawer = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    class: "10",
    section: "A",
    parentName: "",
    dob: "",
    address: "",
  });
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      ...formData,
      name: `${formData.firstName} ${formData.lastName}`,
      rollNumber: Date.now().toString().slice(-4),
    });
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      class: "10",
      section: "A",
      parentName: "",
      dob: "",
      address: "",
    });
    onClose();
  };
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity animate-in fade-in"
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl bg-white h-full shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-300 flex flex-col font-sans">
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">New Admission</h2>
            <p className="text-sm text-slate-500 font-medium">
              Enter student details below.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        <div className="flex-1 p-8 space-y-8">
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider flex items-center gap-2">
              <User size={14} /> Personal Information
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <InputGroup
                icon={User}
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name"
              />
              <InputGroup
                icon={User}
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
              />
              <InputGroup
                icon={Calendar}
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                placeholder="DOB"
              />
              <div className="relative group">
                <select
                  name="gender"
                  className="w-full bg-slate-50 border-none rounded-2xl px-4 py-3.5 pl-11 font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none appearance-none cursor-pointer"
                >
                  <option>Male</option>
                  <option>Female</option>
                </select>
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-emerald-600 uppercase tracking-wider flex items-center gap-2">
              <School size={14} /> Academic Details
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="relative">
                <select
                  name="class"
                  value={formData.class}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border-none rounded-2xl px-4 py-3.5 pl-11 font-bold text-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none appearance-none cursor-pointer"
                >
                  <option>Class 10</option>
                  <option>Class 9</option>
                </select>
                <School className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              </div>
              <div className="relative">
                <select
                  name="section"
                  value={formData.section}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border-none rounded-2xl px-4 py-3.5 pl-11 font-bold text-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none appearance-none cursor-pointer"
                >
                  <option>Section A</option>
                  <option>Section B</option>
                </select>
                <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-amber-600 uppercase tracking-wider flex items-center gap-2">
              <Shield size={14} /> Guardian Info
            </h3>
            <div className="grid grid-cols-1 gap-6">
              <InputGroup
                icon={User}
                name="parentName"
                value={formData.parentName}
                onChange={handleChange}
                placeholder="Guardian Name"
              />
              <div className="grid grid-cols-2 gap-6">
                <InputGroup
                  icon={Phone}
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                />
                <InputGroup
                  icon={Mail}
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                />
              </div>
              <InputGroup
                icon={MapPin}
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Home Address"
              />
            </div>
          </div>
        </div>
        <div className="p-6 border-t border-slate-100 bg-white sticky bottom-0 z-10 flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 py-4 rounded-2xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 py-4 rounded-2xl bg-slate-900 text-white font-bold hover:bg-slate-800 shadow-xl shadow-slate-200 transition-all flex items-center justify-center gap-2 transform active:scale-95"
          >
            <CheckCircle2 size={20} /> Confirm Admission
          </button>
        </div>
      </div>
    </div>
  );
};

const InputGroup = ({ icon: Icon, ...props }) => (
  <div className="relative group">
    <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-indigo-600 transition-colors" />
    <input
      {...props}
      className="w-full bg-slate-50 border-none rounded-2xl px-4 py-3.5 pl-11 font-bold text-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
    />
  </div>
);

export default StudentsListPage;
