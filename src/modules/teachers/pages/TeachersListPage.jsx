import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Plus,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  GraduationCap,
} from "lucide-react";

// Components
import Button from "../../../components/ui/Button";
import Badge from "../../../components/ui/Badge";
import FilterBar from "../../../components/common/FilterBar";
import ConfirmDialog from "../../../components/common/ConfirmDialog"; // 👈 Added Dialog
import { useTeachers } from "../../../store/TeacherContext";

const TeachersListPage = () => {
  const { teachers, deleteTeacher } = useTeachers();
  const navigate = useNavigate(); // 👈 Added Hook

  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({ subject: "" });

  // Dialog State
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Filter Config
  const filterOptions = [
    {
      key: "subject",
      label: "Filter by Subject",
      options: [
        { value: "Mathematics", label: "Mathematics" },
        { value: "Science", label: "Science" },
        { value: "English", label: "English" },
        { value: "History", label: "History" },
      ],
    },
  ];

  // Logic
  const filteredTeachers = teachers.filter((teacher) => {
    const matchesSearch =
      teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject =
      filters.subject === "" || teacher.subject === filters.subject;
    return matchesSearch && matchesSubject;
  });

  // --- HANDLERS ---
  const openDeleteModal = (id) => {
    setDeleteId(id);
    setIsDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deleteId) {
      deleteTeacher(deleteId);
      setDeleteId(null);
    }
  };

  const handleReset = () => {
    setSearchTerm("");
    setFilters({ subject: "" });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-[1600px] mx-auto">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Teachers Management
          </h1>
          <p className="text-slate-500 mt-1">
            Manage faculty profiles and assignments.
          </p>
        </div>
        <Link to="/teachers/add">
          <Button variant="primary" className="shadow-lg shadow-indigo-200">
            <Plus className="w-4 h-4 mr-2" /> Add New Teacher
          </Button>
        </Link>
      </div>

      {/* FILTER BAR */}
      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search by name or email..."
        filterOptions={filterOptions}
        activeFilters={filters}
        onFilterChange={(key, val) =>
          setFilters((prev) => ({ ...prev, [key]: val }))
        }
        onReset={handleReset}
      />

      {/* GRID */}
      {filteredTeachers.length === 0 ? (
        <div className="text-center py-20 bg-white border border-dashed border-slate-200 rounded-2xl">
          <p className="text-slate-400">
            No teachers found matching your criteria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTeachers.map((teacher) => (
            <div
              key={teacher.id}
              className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              {/* Card Header */}
              <div className="p-6 pb-4 flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="h-14 w-14 rounded-full bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xl border-2 border-white shadow-sm">
                      {teacher.name.charAt(0)}
                    </div>
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors">
                      {teacher.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      {teacher.subject} Dept
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="px-6 py-2 space-y-3">
                <div className="flex gap-2 flex-wrap">
                  <Badge variant="neutral" icon={GraduationCap} size="sm">
                    {teacher.qualification}
                  </Badge>
                  <Badge variant="success" size="sm">
                    Active
                  </Badge>
                </div>

                <div className="pt-3 border-t border-slate-50 space-y-2 text-sm">
                  <div className="flex items-center text-slate-600">
                    <div className="w-8 flex justify-center">
                      <Mail size={14} className="text-slate-400" />
                    </div>
                    <span className="truncate">{teacher.email}</span>
                  </div>
                  <div className="flex items-center text-slate-600">
                    <div className="w-8 flex justify-center">
                      <Phone size={14} className="text-slate-400" />
                    </div>
                    <span>{teacher.phone}</span>
                  </div>
                </div>
              </div>

              {/* Card Footer (Actions) */}
              <div className="px-6 py-4 mt-2 bg-slate-50 border-t border-slate-100 flex justify-end gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                {/* 1. VIEW */}
                <button
                  onClick={() => navigate(`/teachers/${teacher.id}`)}
                  className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-white hover:shadow-sm rounded-lg transition-all"
                  title="View Profile"
                >
                  <Eye size={18} />
                </button>

                {/* 2. EDIT */}
                <button
                  onClick={() => navigate(`/teachers/${teacher.id}/edit`)}
                  className="p-2 text-slate-400 hover:text-amber-600 hover:bg-white hover:shadow-sm rounded-lg transition-all"
                  title="Edit"
                >
                  <Edit size={18} />
                </button>

                {/* 3. DELETE */}
                <button
                  onClick={() => openDeleteModal(teacher.id)}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-white hover:shadow-sm rounded-lg transition-all"
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CONFIRM DIALOG */}
      <ConfirmDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Teacher Profile"
        message="Are you sure you want to delete this teacher? This action cannot be undone."
        confirmText="Yes, Delete"
        isDanger={true}
      />
    </div>
  );
};

export default TeachersListPage;
