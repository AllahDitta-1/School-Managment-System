import React from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Calendar, ChevronRight, Plus, Wand2 } from "lucide-react";

const ExamsListPage = () => {
  const navigate = useNavigate();

  // Mock Data
  const exams = [
    { id: 101, title: "Mid-Term Examination 2023", class: "Class 10-A", subject: "Mathematics", date: "2023-10-15", status: "Published" },
    { id: 102, title: "Final Term Physics", class: "Class 12-B", subject: "Physics", date: "2023-12-01", status: "Draft" },
    { id: 103, title: "Weekly Test - English", class: "Class 9-C", subject: "English", date: "2023-10-20", status: "Published" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Exams Management</h1>
          <p className="text-slate-500 mt-1">Select an exam to view detailed results.</p>
        </div>
        
        {/* ACTION BUTTONS GROUP */}
        <div className="flex gap-3">
          {/* 👇 GENERATE PAPER BUTTON */}
          <button 
            onClick={() => navigate('/exams/generate')} 
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors shadow-sm font-medium"
          >
            <Wand2 size={18} className="text-indigo-600" /> Generate Paper
          </button>

          {/* 👇 CREATE EXAM BUTTON */}
          <button 
            onClick={() => navigate('/exams/add')} 
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200 font-medium"
          >
            <Plus size={18} /> Create Exam
          </button>
        </div>
      </div>

      <div className="grid gap-4">
        {exams.map((exam) => (
          <div 
            key={exam.id} 
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between hover:border-indigo-300 transition-all group gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <FileText size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">{exam.title}</h3>
                <div className="flex items-center gap-4 mt-1 text-sm text-slate-500">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {exam.date}</span>
                  <span className="px-2 py-0.5 bg-slate-100 rounded text-slate-600 font-medium">{exam.class}</span>
                  <span>{exam.subject}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${exam.status === 'Published' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                {exam.status}
              </span>
              
              <button 
                onClick={() => navigate(`/exams/${exam.id}/results`)}
                className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors"
              >
                View Results <ChevronRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExamsListPage;