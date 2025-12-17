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
  UploadCloud,
  FileText,
  Image as ImageIcon,
  File as FileIcon,
  ExternalLink,
  Ban,
} from "lucide-react";

import { useStudents } from "../../../store/StudentContext";
import ConfirmDialog from "../../../components/common/ConfirmDialog";

const StudentsListPage = () => {
  const { students, deleteStudent, deleteStudentsBulk, addStudent } =
    useStudents();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClass, setSelectedClass] = useState("All");
  const [selectedSection, setSelectedSection] = useState("All");

  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [currentViewStudent, setCurrentViewStudent] = useState(null);

  // Selection & Delete State
  const [selectedIds, setSelectedIds] = useState([]);
  const [deleteId, setDeleteId] = useState(null);
  const [isBulkDeleteConfirm, setIsBulkDeleteConfirm] = useState(false);

  // --- STATS LOGIC ---
  const stats = useMemo(
    () => ({
      total: students.length,
      active: students.filter((s) => (s.status || "Active") === "Active")
        .length,
      new:
        students.filter(
          (s) =>
            new Date(s.admissionDate) >
            new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
        ).length || 0,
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

  const handleViewStudent = (student) => {
    setCurrentViewStudent(student);
    setIsViewModalOpen(true);
  };

  const handleBulkDeleteClick = () => {
    if (selectedIds.length > 0) setIsBulkDeleteConfirm(true);
  };

  const confirmAction = () => {
    if (isBulkDeleteConfirm) {
      deleteStudentsBulk(selectedIds);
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
        `"${s.name}",${s.rollNumber},${s.class},${s.section},"${
          s.parentName
        }",${s.phone},${s.email},${s.status || "Active"}`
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
    // Responsive Padding (px-4 on mobile, px-6 on tablet+)
    <div className="max-w-[1600px] mx-auto space-y-8 pb-12 px-4 sm:px-6 animate-in fade-in duration-500 font-sans relative">
      {/* 1. HERO CARDS - Responsive Grid */}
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

      {/* 2. FILTERS - Flex Column on Mobile, Row on Desktop */}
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
        <div className="flex gap-2 p-1 w-full md:w-auto overflow-x-auto">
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

      {/* 3. TABLE - Horizontal Scroll on Mobile */}
      <div className="bg-white border border-slate-200 rounded-[2rem] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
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
                const isActive = (student.status || "Active") === "Active";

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
                      {isActive ? (
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-sm shadow-emerald-100/50">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                          </span>{" "}
                          Active
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-slate-100 text-slate-500 border border-slate-200">
                          <Ban size={12} /> Inactive
                        </div>
                      )}
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleViewStudent(student)}
                          className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                        >
                          <Eye size={18} />
                        </button>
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
      </div>

      <AddStudentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={addStudent}
      />

      <ViewStudentModal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        student={currentViewStudent}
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

// --- HELPER COMPONENTS ---

const SelectFilter = ({ value, onChange, options, label }) => (
  <div className="relative min-w-[120px]">
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full appearance-none pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer transition-colors"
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

const InputGroup = ({ icon: Icon, ...props }) => (
  <div className="relative group">
    <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-indigo-600 transition-colors" />
    <input
      {...props}
      className="w-full bg-slate-50 border-none rounded-2xl px-4 py-3.5 pl-11 font-bold text-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
    />
  </div>
);

const formatBytes = (bytes, decimals = 2) => {
  if (!+bytes) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
};

// --- VIEW MODAL (Responsive) ---
const ViewStudentModal = ({ isOpen, onClose, student }) => {
  if (!isOpen || !student) return null;

  const handleViewDocument = (file) => {
    if (file instanceof File) {
      const fileURL = URL.createObjectURL(file);
      window.open(fileURL, "_blank");
    } else {
      window.open(file, "_blank");
    }
  };

  const isActive = (student.status || "Active") === "Active";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 font-sans">
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
        onClick={onClose}
      />
      {/* Responsive Width: w-[95%] for mobile, max-w-3xl for desktop */}
      <div className="relative w-[95%] sm:w-full max-w-3xl bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 fade-in duration-300">
        {/* HEADER */}
        <div className="px-6 py-5 sm:px-8 sm:py-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xl sm:text-2xl shadow-inner">
              {student.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-lg sm:text-2xl font-bold text-slate-900 truncate max-w-[150px] sm:max-w-none">
                {student.name}
              </h2>
              <div className="flex items-center gap-2 sm:gap-3 mt-1">
                <span className="font-mono text-slate-500 text-xs sm:text-sm font-bold bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
                  #{student.rollNumber}
                </span>
                {isActive ? (
                  <span className="text-[10px] sm:text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                    Active
                  </span>
                ) : (
                  <span className="text-[10px] sm:text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
                    Inactive
                  </span>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 custom-scrollbar">
          {/* Responsive Grid: 1 col on mobile, 2 on desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-indigo-500 uppercase tracking-widest flex items-center gap-2">
                  <User size={14} /> Personal Details
                </h3>
                <div className="space-y-3">
                  <ViewField icon={Mail} label="Email" value={student.email} />
                  <ViewField icon={Phone} label="Phone" value={student.phone} />
                  <ViewField
                    icon={Calendar}
                    label="Date of Birth"
                    value={student.dob || "N/A"}
                  />
                  <ViewField
                    icon={School}
                    label="Academic Class"
                    value={`${student.class} - ${student.section}`}
                  />
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-amber-500 uppercase tracking-widest flex items-center gap-2">
                  <Shield size={14} /> Guardian Info
                </h3>
                <div className="space-y-3">
                  <ViewField
                    icon={User}
                    label="Parent Name"
                    value={student.parentName}
                  />
                  <ViewField
                    icon={MapPin}
                    label="Address"
                    value={student.address}
                  />
                </div>
              </div>
            </div>
            <div className="bg-slate-50/50 rounded-3xl p-6 border border-slate-100 h-fit">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xs font-bold text-blue-500 uppercase tracking-widest flex items-center gap-2">
                  <FileText size={14} /> Attached Files
                </h3>
                <span className="bg-white text-slate-400 text-[10px] font-bold px-2 py-1 rounded-md shadow-sm border border-slate-100">
                  {student.documents?.length || 0} Files
                </span>
              </div>
              {!student.documents || student.documents.length === 0 ? (
                <div className="text-center py-12 px-4 rounded-2xl border-2 border-dashed border-slate-200 bg-white">
                  <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-300">
                    <FileText size={20} />
                  </div>
                  <p className="text-slate-400 text-xs font-bold">
                    No documents uploaded.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {student.documents.map((file, index) => (
                    <div
                      key={index}
                      onClick={() => handleViewDocument(file)}
                      className="group bg-white border border-slate-200 p-3 rounded-2xl shadow-sm hover:shadow-md hover:border-indigo-300 transition-all flex items-center gap-3 cursor-pointer relative overflow-hidden"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                        {file.type && file.type.includes("image") ? (
                          <ImageIcon size={20} />
                        ) : (
                          <FileIcon size={20} />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-slate-700 truncate group-hover:text-indigo-600 transition-colors">
                          {file.name}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] font-medium text-slate-400 uppercase bg-slate-50 px-1.5 rounded">
                            {formatBytes(file.size)}
                          </span>
                        </div>
                      </div>
                      <div className="absolute right-4 text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0 duration-200">
                        <ExternalLink size={16} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="p-6 border-t border-slate-100 bg-slate-50 sticky bottom-0 z-10 flex justify-end">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold hover:bg-slate-100 hover:text-slate-900 transition-colors shadow-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const ViewField = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 flex-shrink-0">
      <Icon size={16} />
    </div>
    <div className="min-w-0 flex-1">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-0.5">
        {label}
      </p>
      <p className="text-sm font-bold text-slate-800 truncate">
        {value || "N/A"}
      </p>
    </div>
  </div>
);

// --- CENTERED ADD STUDENT MODAL (Responsive) ---
const AddStudentModal = ({ isOpen, onClose, onAdd }) => {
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
    documents: [],
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileChange = (e) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setFormData((prev) => ({
        ...prev,
        documents: [...prev.documents, ...files],
      }));
    }
  };

  const removeDocument = (index) => {
    setFormData((prev) => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index),
    }));
  };

  const handleViewDocument = (file) => {
    const fileURL = URL.createObjectURL(file);
    window.open(fileURL, "_blank");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      ...formData,
      name: `${formData.firstName} ${formData.lastName}`,
      rollNumber: Date.now().toString().slice(-4),
      status: "Active",
      admissionDate: new Date().toISOString(),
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
      documents: [],
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 font-sans">
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity animate-in fade-in"
        onClick={onClose}
      />

      {/* Responsive Width: w-[95%] for mobile, max-w-2xl for desktop */}
      <div className="relative w-[95%] sm:w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 fade-in duration-300">
        {/* Header */}
        <div className="px-6 py-5 sm:px-8 sm:py-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              New Admission
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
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

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-8 custom-scrollbar">
          {/* PERSONAL INFO */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider flex items-center gap-2">
              <User size={14} /> Personal Information
            </h3>
            {/* Responsive Grid: 1 col mobile, 2 col desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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

          {/* ACADEMIC INFO */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-emerald-600 uppercase tracking-wider flex items-center gap-2">
              <School size={14} /> Academic Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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

          {/* GUARDIAN INFO */}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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

          {/* DOCUMENT UPLOAD SECTION */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-bold text-blue-600 uppercase tracking-wider flex items-center gap-2">
                <FileText size={14} /> Documents
              </h3>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">
                {formData.documents.length} Files Attached
              </span>
            </div>

            <div className="relative group overflow-hidden rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 hover:bg-indigo-50 transition-all duration-300">
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
              />
              <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
                <div className="p-4 bg-white rounded-full shadow-sm text-indigo-500 mb-3 group-hover:scale-110 group-hover:shadow-md transition-all duration-300">
                  <UploadCloud size={28} strokeWidth={1.5} />
                </div>
                <p className="text-sm font-bold text-slate-700">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  PDF, PNG, JPG (Max 5MB)
                </p>
              </div>
            </div>

            {formData.documents.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                {formData.documents.map((file, index) => (
                  <div
                    key={index}
                    className="relative group bg-white border border-slate-100 p-3 rounded-xl shadow-sm hover:shadow-md hover:border-indigo-100 transition-all flex items-center gap-3 overflow-hidden"
                  >
                    <div
                      onClick={() => handleViewDocument(file)}
                      className="flex-1 flex items-center gap-3 cursor-pointer min-w-0"
                      title="Click to view file"
                    >
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                        {file.type.includes("image") ? (
                          <ImageIcon size={20} />
                        ) : (
                          <FileIcon size={20} />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-700 truncate group-hover:text-indigo-600 transition-colors">
                          {file.name}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] font-medium text-slate-400 uppercase">
                            {formatBytes(file.size)}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                          <span className="text-[10px] font-bold text-emerald-500 flex items-center gap-0.5">
                            <CheckCircle2 size={8} /> Ready
                          </span>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeDocument(index)}
                      className="p-1.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 transition-colors z-10"
                    >
                      <X size={16} />
                    </button>
                    <div
                      onClick={() => handleViewDocument(file)}
                      className="absolute top-2 right-8 p-1.5 text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:text-indigo-600"
                    >
                      <ExternalLink size={14} />
                    </div>
                    <div className="absolute bottom-0 left-0 h-0.5 bg-emerald-500 w-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100 bg-white sticky bottom-0 z-10 flex flex-col sm:flex-row gap-4">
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

export default StudentsListPage;
