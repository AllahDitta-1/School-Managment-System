import React, { useState } from "react";
import { Trash2, Link as LinkIcon, Filter, X, BookOpen, User, Users } from "lucide-react";
import Button from "../../../components/ui/Button";
import Select from "../../../components/ui/Select";
import Checkbox from "../../../components/ui/Checkbox"; 
import ConfirmDialog from "../../../components/common/ConfirmDialog"; 

import { useClasses } from "../../../store/ClassContext";
import { useSubjects } from "../../../store/SubjectContext";
import { useTeachers } from "../../../store/TeacherContext";
import { useTimetable } from "../../../store/TimetableContext";

const ClassSubjectMappingPage = () => {
  const { classes } = useClasses();
  const { subjects } = useSubjects();
  const { teachers } = useTeachers();
  const { allocations, assignSubjectToClass, removeAllocation } = useTimetable();

  // Form State
  const [formClass, setFormClass] = useState("");
  const [formSubject, setFormSubject] = useState("");
  const [formTeacher, setFormTeacher] = useState("");

  // Filter & Selection State
  const [filterClass, setFilterClass] = useState(""); 
  const [selectedIds, setSelectedIds] = useState([]);
  
  // Delete State
  const [deleteId, setDeleteId] = useState(null);
  const [isBulkDelete, setIsBulkDelete] = useState(false);

  // --- LOGIC ---
  const handleAssign = (e) => {
    e.preventDefault();
    if (!formClass || !formSubject || !formTeacher) return;
    assignSubjectToClass({
      classId: parseInt(formClass),
      subjectId: parseInt(formSubject),
      teacherId: parseInt(formTeacher),
    });
    setFormSubject("");
    setFormTeacher("");
  };

  const currentAllocations = allocations.filter(
    (a) => !filterClass || String(a.classId) === String(filterClass)
  );

  // Helpers
  const getClassName = (id) => { const c = classes.find((x) => String(x.id) === String(id)); return c ? `${c.name} - ${c.section}` : "Unknown"; };
  const getSubjectName = (id) => subjects.find((x) => String(x.id) === String(id))?.name || "Unknown";
  const getTeacherName = (id) => teachers.find((x) => String(x.id) === String(id))?.name || "Unknown";

  // --- SELECTION HANDLERS ---
  const handleSelectAll = () => {
    if (selectedIds.length === currentAllocations.length) setSelectedIds([]);
    else setSelectedIds(currentAllocations.map(a => a.id));
  };

  const handleSelectRow = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  // --- DELETE HANDLERS ---
  const handleDeleteClick = (id) => setDeleteId(id);
  
  const handleBulkDeleteClick = () => {
    if(selectedIds.length > 0) setIsBulkDelete(true);
  };

  const confirmDelete = () => {
    if (isBulkDelete) {
      selectedIds.forEach(id => removeAllocation(id));
      setSelectedIds([]);
      setIsBulkDelete(false);
    } else if (deleteId) {
      removeAllocation(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 md:p-6 space-y-6 animate-in fade-in duration-500 font-sans">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Assign Subjects</h1>
      </div>

      {/* 1. ASSIGNMENT FORM */}
      <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2">
          <LinkIcon size={20} className="text-indigo-500" />
          Create Allocation
        </h3>
        <form onSubmit={handleAssign} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <Select 
            label="Select Class" 
            value={formClass} 
            onChange={(e) => setFormClass(e.target.value)} 
            options={classes.map((c) => ({ value: c.id, label: `${c.name} - ${c.section}` }))} 
            placeholder="Choose Class..." 
            required 
          />
          <Select 
            label="Select Subject" 
            value={formSubject} 
            onChange={(e) => setFormSubject(e.target.value)} 
            options={subjects.map((s) => ({ value: s.id, label: s.name }))} 
            placeholder="Choose Subject..." 
            required 
          />
          <Select 
            label="Assign Teacher" 
            value={formTeacher} 
            onChange={(e) => setFormTeacher(e.target.value)} 
            options={teachers.map((t) => ({ value: t.id, label: t.name }))} 
            placeholder="Choose Teacher..." 
            required 
          />
          <Button type="submit" variant="primary" className="w-full">
            Assign
          </Button>
        </form>
      </div>

      {/* 2. LIST SECTION */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
        
        {/* Header Bar: Counts, Bulk Actions, Filters */}
        <div className="px-5 py-4 border-b border-gray-200 bg-gray-50/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <h3 className="font-bold text-gray-700">Allocations <span className="text-gray-400 font-medium ml-1">({currentAllocations.length})</span></h3>
            
            {/* Bulk Delete */}
            {selectedIds.length > 0 && (
              <button 
                onClick={handleBulkDeleteClick}
                className="text-xs bg-red-50 text-red-600 px-3 py-1.5 rounded-lg font-bold hover:bg-red-100 transition-colors flex items-center gap-1 animate-in fade-in border border-red-100"
              >
                <Trash2 size={14} /> Delete ({selectedIds.length})
              </button>
            )}
          </div>

          {/* Filter */}
          <div className="w-full md:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select 
                className="w-full sm:w-64 pl-9 pr-4 py-2 text-sm border-gray-300 rounded-xl shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-white" 
                value={filterClass} 
                onChange={(e) => setFilterClass(e.target.value)}
              >
                <option value="">All Classes</option>
                {classes.map((c) => <option key={c.id} value={c.id}>{c.name} - {c.section}</option>)}
              </select>
            </div>
            {filterClass && (
              <button onClick={() => setFilterClass("")} className="text-xs text-red-600 font-bold hover:underline px-2 self-end sm:self-center">
                Clear
              </button>
            )}
          </div>
        </div>

        {/* --- MOBILE VIEW: CARDS (Visible on small screens) --- */}
        <div className="block md:hidden bg-slate-50 p-4 space-y-3">
          
          {/* Mobile Select All */}
          {currentAllocations.length > 0 && (
            <div className="flex items-center gap-2 px-1 mb-2">
               <Checkbox 
                  checked={selectedIds.length === currentAllocations.length && currentAllocations.length > 0} 
                  onChange={handleSelectAll} 
                />
                <span className="text-xs font-bold text-gray-500 uppercase">Select All</span>
            </div>
          )}

          {currentAllocations.length === 0 ? (
             <div className="text-center py-8 text-gray-400 text-sm font-medium">No allocations found.</div>
          ) : (
            currentAllocations.map((alloc) => {
              const isSelected = selectedIds.includes(alloc.id);
              return (
                <div key={alloc.id} className={`bg-white p-4 rounded-xl shadow-sm border transition-all ${isSelected ? 'border-indigo-300 ring-1 ring-indigo-300' : 'border-gray-200'}`}>
                  <div className="flex items-start gap-3">
                    <div className="pt-1">
                      <Checkbox checked={isSelected} onChange={() => handleSelectRow(alloc.id)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      
                      {/* Top Row: Class & Delete */}
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
                            <Users size={12} /> {getClassName(alloc.classId)}
                          </span>
                        </div>
                        <button 
                          onClick={() => handleDeleteClick(alloc.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      {/* Content */}
                      <h4 className="font-bold text-gray-800 text-sm flex items-center gap-2 mb-1">
                        <BookOpen size={14} className="text-indigo-500" />
                        {getSubjectName(alloc.subjectId)}
                      </h4>
                      <p className="text-xs text-gray-500 flex items-center gap-2 font-medium">
                        <User size={14} className="text-emerald-500" />
                        {getTeacherName(alloc.teacherId)}
                      </p>

                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* --- DESKTOP VIEW: TABLE (Hidden on small screens) --- */}
        <div className="hidden md:block overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50/50 text-xs font-bold text-gray-500 uppercase tracking-wider">
              <tr>
                <th className="pl-6 py-4 w-10">
                  <Checkbox 
                    checked={selectedIds.length === currentAllocations.length && currentAllocations.length > 0} 
                    onChange={handleSelectAll} 
                  />
                </th>
                <th className="px-6 py-4 text-left">Class</th>
                <th className="px-6 py-4 text-left">Subject</th>
                <th className="px-6 py-4 text-left">Assigned Teacher</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {currentAllocations.length === 0 ? (
                <tr><td colSpan="5" className="px-6 py-12 text-center text-gray-400 text-sm italic">No allocations found. Use the form above to assign subjects.</td></tr>
              ) : (
                currentAllocations.map((alloc) => {
                  const isSelected = selectedIds.includes(alloc.id);
                  return (
                    <tr key={alloc.id} className={`hover:bg-gray-50/80 transition-colors group ${isSelected ? 'bg-indigo-50/30' : ''}`}>
                      <td className="pl-6 py-4">
                        <Checkbox checked={isSelected} onChange={() => handleSelectRow(alloc.id)} />
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-gray-100 text-gray-700">
                           {getClassName(alloc.classId)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                           <BookOpen size={16} className="text-indigo-500" />
                           <span className="text-sm font-bold text-gray-700">{getSubjectName(alloc.subjectId)}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                         <div className="flex items-center gap-2">
                           <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[10px] font-bold">
                              {getTeacherName(alloc.teacherId).charAt(0)}
                           </div>
                           <span className="text-sm font-medium text-gray-600">{getTeacherName(alloc.teacherId)}</span>
                         </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => handleDeleteClick(alloc.id)}
                          className="text-gray-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                          title="Remove Assignment"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

      </div>

      {/* CONFIRM DIALOG */}
      <ConfirmDialog 
        isOpen={!!deleteId || isBulkDelete}
        onClose={() => { setDeleteId(null); setIsBulkDelete(false); }}
        onConfirm={confirmDelete}
        title={isBulkDelete ? `Delete ${selectedIds.length} Assignments?` : "Delete Assignment?"}
        message="This will unassign the teacher from this subject."
        confirmText="Yes, Delete"
        variant="danger"
      />

    </div>
  );
};

export default ClassSubjectMappingPage;