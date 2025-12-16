import React, { useState } from 'react';
import { Save, Edit2, CheckCircle2, AlertCircle } from 'lucide-react';
import Badge from '../../../components/ui/Badge';

const MarksEntryTable = ({ students = [], maxMarks = 100, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [marksData, setMarksData] = useState(students);

  // --- HANDLER: INPUT CHANGE ---
  const handleMarkChange = (id, value) => {
    let numValue = parseInt(value) || 0;
    
    // Validation: Don't exceed max marks
    if (numValue > maxMarks) numValue = maxMarks;
    if (numValue < 0) numValue = 0;

    setMarksData(prev => prev.map(student => {
      if (student.id === id) {
        const percentage = Math.round((numValue / maxMarks) * 100);
        let grade = 'F';
        if (percentage >= 90) grade = 'A+';
        else if (percentage >= 80) grade = 'A';
        else if (percentage >= 70) grade = 'B';
        else if (percentage >= 60) grade = 'C';
        else if (percentage >= 50) grade = 'D';

        return { ...student, marks: numValue, percentage, grade };
      }
      return student;
    }));
  };

  // --- HANDLER: SAVE ---
  const handleSave = () => {
    setIsEditing(false);
    if (onSave) onSave(marksData);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      
      {/* Header */}
      <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
        <h3 className="font-bold text-slate-800">Student Marks List</h3>
        <div>
          {isEditing ? (
            <button 
              onClick={handleSave}
              className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-indigo-700 transition-all active:scale-95"
            >
              <Save size={16} /> Save Marks
            </button>
          ) : (
            <button 
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-50 transition-all"
            >
              <Edit2 size={16} /> Edit Marks
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">
              <th className="px-6 py-4">Roll No</th>
              <th className="px-6 py-4">Student Name</th>
              <th className="px-6 py-4 text-center">Marks Obtained <span className="text-slate-400">/ {maxMarks}</span></th>
              <th className="px-6 py-4 text-center">Percentage</th>
              <th className="px-6 py-4 text-center">Grade</th>
              <th className="px-6 py-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {marksData.map((student) => (
              <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-mono text-sm text-slate-600">#{student.rollNo}</td>
                <td className="px-6 py-4 font-semibold text-slate-800">{student.name}</td>
                
                {/* Editable Input */}
                <td className="px-6 py-4 text-center">
                  {isEditing ? (
                    <input 
                      type="number" 
                      value={student.marks} 
                      onChange={(e) => handleMarkChange(student.id, e.target.value)}
                      className="w-20 text-center p-2 border border-indigo-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none font-bold text-slate-800"
                    />
                  ) : (
                    <span className="font-bold text-slate-700 text-lg">{student.marks}</span>
                  )}
                </td>

                <td className="px-6 py-4 text-center font-medium text-slate-600">
                  {student.percentage}%
                </td>

                <td className="px-6 py-4 text-center">
                  <Badge variant={student.grade === 'F' ? 'danger' : 'success'} size="sm" className="w-10 justify-center">
                    {student.grade}
                  </Badge>
                </td>

                <td className="px-6 py-4 text-right">
                  {student.grade === 'F' ? (
                    <span className="text-red-500 flex items-center justify-end gap-1 text-xs font-bold uppercase"><AlertCircle size={14} /> Fail</span>
                  ) : (
                    <span className="text-emerald-500 flex items-center justify-end gap-1 text-xs font-bold uppercase"><CheckCircle2 size={14} /> Pass</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MarksEntryTable;