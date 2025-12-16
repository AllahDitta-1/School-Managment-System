import React, { useState } from 'react';
import { 
  Clock, MapPin, FileText, Download 
} from 'lucide-react';

// 👇 1. IMPORT PDF GENERATOR
import { generatePDF } from '../../../utils/pdfGenerator';

// --- MOCK SCHEDULE ---
const SCHEDULE = [
  { id: 1, date: '2024-10-15', day: 'Monday', subject: 'Mathematics', time: '09:00 AM - 12:00 PM', room: 'Hall A' },
  { id: 2, date: '2024-10-17', day: 'Wednesday', subject: 'Physics', time: '09:00 AM - 12:00 PM', room: 'Hall B' },
  { id: 3, date: '2024-10-19', day: 'Friday', subject: 'English', time: '09:00 AM - 12:00 PM', room: 'Room 101' },
  { id: 4, date: '2024-10-22', day: 'Monday', subject: 'Computer Science', time: '09:00 AM - 12:00 PM', room: 'Lab 1' },
];

const ExamSchedulePage = () => {
  const [selectedClass, setSelectedClass] = useState('10');

  // 👇 2. PDF DOWNLOAD LOGIC
  const handleDownloadPDF = () => {
    const title = `Exam Datesheet - Class ${selectedClass}`;
    const headers = ["Date", "Day", "Subject", "Time", "Room"];
    
    // Map data
    const data = SCHEDULE.map(item => [
      item.date,
      item.day,
      item.subject,
      item.time,
      item.room
    ]);

    generatePDF(title, headers, data, `Datesheet_Class_${selectedClass}.pdf`);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12 animate-in fade-in duration-500 font-sans">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Exam Datesheet</h1>
          <p className="text-slate-500 mt-1">Mid-Term Examination Schedule 2024</p>
        </div>
        <div className="flex items-center gap-3">
          <select 
            value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}
            className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 cursor-pointer shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="10">Class 10</option>
            <option value="9">Class 9</option>
          </select>
          
          {/* 👇 3. CONNECTED BUTTON */}
          <button 
            onClick={handleDownloadPDF}
            className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:bg-slate-800 transition-all active:scale-95"
          >
            <Download size={16} /> Download PDF
          </button>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative border-l-2 border-slate-200 ml-4 space-y-8">
        {SCHEDULE.map((exam) => (
          <div key={exam.id} className="relative pl-8 group">
            
            {/* Timeline Dot */}
            <div className="absolute -left-[9px] top-6 w-4 h-4 bg-indigo-600 rounded-full border-4 border-white shadow-sm group-hover:scale-125 transition-transform duration-300"></div>

            {/* Date Badge */}
            <div className="absolute -left-20 top-6 text-right w-12 hidden md:block">
              <span className="block text-sm font-bold text-slate-900">{new Date(exam.date).getDate()}</span>
              <span className="block text-[10px] font-bold text-slate-400 uppercase">{new Date(exam.date).toLocaleString('default', { month: 'short' })}</span>
            </div>

            {/* Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all group cursor-default">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                
                {/* Subject Info */}
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shadow-sm">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{exam.subject}</h3>
                    <p className="text-sm text-slate-500 font-medium">{exam.day}, {exam.date}</p>
                  </div>
                </div>

                {/* Timing & Room */}
                <div className="flex gap-4">
                  <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                    <Clock size={14} className="text-slate-400" />
                    <span className="text-xs font-bold text-slate-600">{exam.time}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                    <MapPin size={14} className="text-slate-400" />
                    <span className="text-xs font-bold text-slate-600">{exam.room}</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default ExamSchedulePage;