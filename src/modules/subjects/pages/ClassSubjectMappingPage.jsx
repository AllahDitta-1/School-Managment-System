import React, { useState } from "react";
import { Trash2, Link as LinkIcon, Filter, X } from "lucide-react";
import Button from "../../../components/ui/Button";
import Select from "../../../components/ui/Select";
import Checkbox from "../../../components/ui/Checkbox"; // Make sure this exists
import ConfirmDialog from "../../../components/common/ConfirmDialog"; // Make sure this exists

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
    <div className="space-y-6 animate-in fade-in duration-500">
      <h1 className="text-2xl font-bold text-gray-800">Assign Subjects to Teachers</h1>

      {/* Assignment Form */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-gray-700 mb-4 border-b pb-2">1. Create New Assignment</h3>
        <form onSubmit={handleAssign} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <Select label="Select Class" value={formClass} onChange={(e) => setFormClass(e.target.value)} options={classes.map((c) => ({ value: c.id, label: `${c.name} - ${c.section}` }))} placeholder="Choose Class..." required />
          <Select label="Select Subject" value={formSubject} onChange={(e) => setFormSubject(e.target.value)} options={subjects.map((s) => ({ value: s.id, label: s.name }))} placeholder="Choose Subject..." required />
          <Select label="Assign Teacher" value={formTeacher} onChange={(e) => setFormTeacher(e.target.value)} options={teachers.map((t) => ({ value: t.id, label: t.name }))} placeholder="Choose Teacher..." required />
          <Button type="submit" variant="primary"><LinkIcon className="w-4 h-4 mr-2" /> Assign</Button>
        </form>
      </div>

      {/* List Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        
        {/* Table Header + Filter Bar */}
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <h3 className="font-bold text-gray-700">Current Allocations ({currentAllocations.length})</h3>
            
            {/* BULK DELETE BUTTON */}
            {selectedIds.length > 0 && (
              <button 
                onClick={handleBulkDeleteClick}
                className="text-xs bg-red-50 text-red-600 px-3 py-1.5 rounded-md font-bold hover:bg-red-100 transition-colors flex items-center gap-1 animate-in fade-in"
              >
                <Trash2 size={14} /> Delete Selected
              </button>
            )}
          </div>

          {/* Filter Dropdown */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <select className="text-sm border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500" value={filterClass} onChange={(e) => setFilterClass(e.target.value)}>
              <option value="">Show All Classes</option>
              {classes.map((c) => <option key={c.id} value={c.id}>{c.name} - {c.section}</option>)}
            </select>
            {filterClass && <button onClick={() => setFilterClass("")} className="text-xs text-red-600 hover:underline flex items-center"><X className="w-3 h-3 mr-1" /> Clear Filter</button>}
          </div>
        </div>

        {/* TABLE */}
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-white">
            <tr>
              {/* Checkbox Header */}
              <th className="pl-6 py-3 w-10">
                <Checkbox 
                  checked={selectedIds.length === currentAllocations.length && currentAllocations.length > 0} 
                  onChange={handleSelectAll} 
                />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assigned Teacher</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {currentAllocations.length === 0 ? (
              <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-500">No allocations found. Use the form above to assign subjects.</td></tr>
            ) : (
              currentAllocations.map((alloc) => {
                const isSelected = selectedIds.includes(alloc.id);
                return (
                  <tr key={alloc.id} className={`hover:bg-gray-50 transition-colors ${isSelected ? 'bg-blue-50/50' : ''}`}>
                    <td className="pl-6 py-4">
                      <Checkbox checked={isSelected} onChange={() => handleSelectRow(alloc.id)} />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-bold">{getClassName(alloc.classId)}</td>
                    <td className="px-6 py-4 text-sm text-blue-600 font-medium">{getSubjectName(alloc.subjectId)}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{getTeacherName(alloc.teacherId)}</td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleDeleteClick(alloc.id)}
                        className="text-red-600 hover:text-red-900 bg-red-50 p-2 rounded-full transition-colors"
                        title="Remove Assignment"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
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