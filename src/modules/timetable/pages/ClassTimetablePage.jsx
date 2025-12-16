import React, { useState } from 'react';
import { Save, Trash2, Calendar, Lock } from 'lucide-react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { useClasses } from '../../../store/ClassContext';
import { useTimetable } from '../../../store/TimetableContext';
import { useSubjects } from '../../../store/SubjectContext';
import { useTeachers } from '../../../store/TeacherContext';
import { useAuth } from '../../../store/AuthContext'; // 👈 Import Auth

const ClassTimetablePage = () => {
  const { user } = useAuth(); // Get logged in user info
  const { classes } = useClasses();
  const { subjects } = useSubjects();
  const { teachers } = useTeachers();
  const { schedule, setSchedule, getClassAllocations } = useTimetable();

  const [selectedClass, setSelectedClass] = useState('');
  const [form, setForm] = useState({ day: 'Monday', period: '1', allocationId: '' });

  // 1. Get subjects assigned to this class
  const allClassAllocations = selectedClass ? getClassAllocations(selectedClass) : [];

  // 🔒 SECURITY FILTER:
  // If Admin -> See all subjects
  // If Teacher -> See ONLY subjects assigned to THEM
  const availableAllocations = user?.role === 'teacher'
    ? allClassAllocations.filter(a => a.teacherId === user.id)
    : allClassAllocations;

  // 2. Get current schedule for this class
  const classSchedule = schedule.filter(s => s.classId === parseInt(selectedClass));

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const periods = [1, 2, 3, 4, 'Break', 5, 6, 7, 8];

  const handleAddToSchedule = (e) => {
    e.preventDefault();
    if (!selectedClass || !form.allocationId) return;

    const alloc = allClassAllocations.find(a => a.id === parseInt(form.allocationId));
    if (!alloc) return;

    // Check if slot is already taken by SOMEONE ELSE
    const existingSlot = classSchedule.find(s => s.day === form.day && s.period === parseInt(form.period));
    if (existingSlot) {
      // If I am a teacher, and the slot is not mine, prevent overwrite
      if (user?.role === 'teacher' && existingSlot.teacherId !== user.id) {
        alert("This slot is already occupied by another teacher!");
        return;
      }
    }

    const newSlot = {
      id: Date.now(),
      classId: parseInt(selectedClass),
      day: form.day,
      period: parseInt(form.period),
      subjectId: alloc.subjectId,
      teacherId: alloc.teacherId
    };

    // Remove existing slot (overwrite)
    const updatedSchedule = schedule.filter(s => 
      !(s.classId === newSlot.classId && s.day === newSlot.day && s.period === newSlot.period)
    );

    setSchedule([...updatedSchedule, newSlot]);
  };

  const handleRemoveSlot = (slot) => {
    // 🔒 SECURITY CHECK: Teachers can only delete their own slots
    if (user?.role === 'teacher' && slot.teacherId !== user.id) {
      alert("You cannot remove another teacher's class.");
      return;
    }
    setSchedule(schedule.filter(s => s.id !== slot.id));
  };

  const getSlotContent = (day, period) => {
    const slot = classSchedule.find(s => s.day === day && s.period === period);
    if (!slot) return null;

    const subj = subjects.find(s => s.id === slot.subjectId);
    const teach = teachers.find(t => t.id === slot.teacherId);

    // 🎨 VISUAL LOGIC:
    // Is this slot editable by the current user?
    const isMySlot = user?.role === 'admin' || slot.teacherId === user?.id;

    return (
      <div className={`
        p-2 rounded border text-center relative group h-full flex flex-col justify-center transition-all
        ${isMySlot ? 'bg-blue-50 border-blue-100' : 'bg-gray-100 border-gray-200 opacity-80'}
      `}>
        <div className={`font-bold text-xs sm:text-sm ${isMySlot ? 'text-blue-800' : 'text-gray-600'}`}>
          {subj?.name}
        </div>
        <div className="text-xs text-gray-500 truncate">{teach?.name}</div>

        {/* Only show Trash icon if it is MY slot */}
        {isMySlot ? (
          <button 
            onClick={() => handleRemoveSlot(slot)}
            className="absolute top-1 right-1 text-red-400 hidden group-hover:block hover:text-red-600"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        ) : (
          <div className="absolute top-1 right-1 text-gray-400">
            <Lock className="w-3 h-3" />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Class Timetable</h1>
      </div>

      {/* Controls */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 1. Select Class */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Select Class</label>
          <Select 
            value={selectedClass} 
            onChange={(e) => setSelectedClass(e.target.value)}
            options={classes.map(c => ({ value: c.id, label: `${c.name} - ${c.section}` }))}
            placeholder="Choose Class..."
          />
        </div>

        {/* 2. Add Slot Form */}
        {selectedClass && (
          <form onSubmit={handleAddToSchedule} className="lg:col-span-2 flex flex-col md:flex-row gap-4 items-end border-l pl-6">
            <Select 
              label="Day" 
              value={form.day} 
              onChange={(e) => setForm({...form, day: e.target.value})}
              options={days.map(d => ({ value: d, label: d }))}
              className="w-32"
            />
            <Select 
              label="Period" 
              value={form.period} 
              onChange={(e) => setForm({...form, period: e.target.value})}
              options={[1,2,3,4,5,6,7,8].map(p => ({ value: p, label: `Period ${p}` }))}
              className="w-32"
            />
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <select 
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border bg-white"
                value={form.allocationId}
                onChange={(e) => setForm({...form, allocationId: e.target.value})}
              >
                <option value="">Select Subject...</option>
                {availableAllocations.map(alloc => {
                   const sName = subjects.find(s => s.id === alloc.subjectId)?.name;
                   // If admin, show teacher name. If teacher, just show subject
                   const tName = teachers.find(t => t.id === alloc.teacherId)?.name;
                   return <option key={alloc.id} value={alloc.id}>{sName} {user?.role === 'admin' ? `(${tName})` : ''}</option>
                })}
              </select>
              {availableAllocations.length === 0 && (
                <p className="text-xs text-red-500 mt-1">
                  {user?.role === 'teacher' ? "You are not assigned to this class." : "No subjects assigned."}
                </p>
              )}
            </div>
            <Button type="submit" disabled={!form.allocationId}>
              <Save className="w-4 h-4 mr-2" /> Add
            </Button>
          </form>
        )}
      </div>

      {/* Timetable Grid */}
      {selectedClass ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 border-collapse">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase border">Day</th>
                {periods.map((p, i) => (
                  <th key={i} className={`px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase border ${p === 'Break' ? 'bg-orange-50' : ''}`}>
                    {p === 'Break' ? 'BREAK' : `P-${p}`}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {days.map(day => (
                <tr key={day}>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-bold text-gray-900 border bg-gray-50">
                    {day}
                  </td>
                  {periods.map((p, i) => (
                    <td key={i} className={`p-1 border h-20 w-32 align-top ${p === 'Break' ? 'bg-orange-50' : ''}`}>
                      {p !== 'Break' && getSlotContent(day, p)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <Calendar className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No Class Selected</h3>
          <p className="mt-1 text-sm text-gray-500">Select a class to manage the timetable.</p>
        </div>
      )}
    </div>
  );
};

export default ClassTimetablePage;