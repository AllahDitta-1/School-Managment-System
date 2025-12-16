import React, { useState, useMemo } from 'react';
import { 
  Trophy, TrendingUp, BookOpen, Download, 
  ChevronDown, FileText, Star, AlertCircle 
} from 'lucide-react';

// --- MOCK DATA (Replace with API) ---
const EXAM_DATA = {
  'midterm': {
    id: 'midterm',
    title: 'Midterm Examination 2024',
    date: 'Oct 15, 2024',
    subjects: [
      { name: 'Mathematics', obtained: 88, total: 100, grade: 'A' },
      { name: 'Physics', obtained: 76, total: 100, grade: 'B+' },
      { name: 'Chemistry', obtained: 92, total: 100, grade: 'A+' },
      { name: 'English', obtained: 85, total: 100, grade: 'A' },
      { name: 'Computer Science', obtained: 98, total: 100, grade: 'O' },
    ]
  },
  'final': {
    id: 'final',
    title: 'Annual Examination 2024',
    date: 'Mar 20, 2025',
    subjects: [
      { name: 'Mathematics', obtained: 95, total: 100, grade: 'O' },
      { name: 'Physics', obtained: 82, total: 100, grade: 'A' },
      { name: 'Chemistry', obtained: 88, total: 100, grade: 'A' },
      { name: 'English', obtained: 84, total: 100, grade: 'A' },
      { name: 'Computer Science', obtained: 99, total: 100, grade: 'O' },
    ]
  }
};

const StudentResultsTab = () => {
  const [selectedExam, setSelectedExam] = useState('midterm');
  const currentResult = EXAM_DATA[selectedExam];

  // --- Calculations ---
  const stats = useMemo(() => {
    const totalMarks = currentResult.subjects.reduce((sum, sub) => sum + sub.total, 0);
    const obtainedMarks = currentResult.subjects.reduce((sum, sub) => sum + sub.obtained, 0);
    const percentage = Math.round((obtainedMarks / totalMarks) * 100);
    
    // Determine overall grade
    let overallGrade = 'F';
    if (percentage >= 90) overallGrade = 'O';
    else if (percentage >= 80) overallGrade = 'A+';
    else if (percentage >= 70) overallGrade = 'A';
    else if (percentage >= 60) overallGrade = 'B';
    
    return { totalMarks, obtainedMarks, percentage, overallGrade };
  }, [currentResult]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* --- 1. HEADER & EXAM SELECTOR --- */}
      <div className="flex flex-col sm:flex-row justify-between items-end gap-4 border-b border-slate-100 pb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Academic Performance</h2>
          <p className="text-sm text-slate-500 mt-1">Detailed breakdown of marks and grades.</p>
        </div>
        
        <div className="relative group">
          <select 
            value={selectedExam}
            onChange={(e) => setSelectedExam(e.target.value)}
            className="appearance-none pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 hover:border-indigo-300 transition-all cursor-pointer min-w-[200px]"
          >
            <option value="midterm">Midterm Exam</option>
            <option value="final">Annual Exam</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
        </div>
      </div>

      {/* --- 2. STATS CARDS (Bento Style) --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* GPA / Grade Card */}
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200 relative overflow-hidden">
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <p className="text-indigo-100 text-xs font-bold uppercase tracking-wider">Overall Grade</p>
              <h3 className="text-5xl font-bold mt-2">{stats.overallGrade}</h3>
              <p className="text-indigo-100 text-sm mt-1">Excellent Performance</p>
            </div>
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
              <Trophy size={24} className="text-white" />
            </div>
          </div>
          {/* Decorative Circles */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        </div>

        {/* Percentage Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Percentage</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-1">{stats.percentage}%</h3>
            </div>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <TrendingUp size={20} />
            </div>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000" style={{ width: `${stats.percentage}%` }}></div>
          </div>
        </div>

        {/* Performance Graph (SVG) */}
        <div className="bg-white p-0 rounded-2xl border border-slate-200 shadow-sm overflow-hidden relative group">
           <div className="p-6 pb-0">
             <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Trend</p>
             <h3 className="text-lg font-bold text-slate-900 mt-1">Consistent Growth</h3>
           </div>
           <div className="absolute bottom-0 w-full h-24">
              <ResultWave />
           </div>
        </div>
      </div>

      {/* --- 3. DETAILED MARKS TABLE --- */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
          <div>
             <h3 className="text-lg font-bold text-slate-800">{currentResult.title}</h3>
             <p className="text-xs text-slate-500 font-mono mt-1">Issued: {currentResult.date}</p>
          </div>
          <button className="flex items-center gap-2 text-sm font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-lg transition-colors">
            <Download size={16} /> Download Report
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Subject</th>
                <th className="px-6 py-4">Marks Obtained</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Grade</th>
                <th className="px-6 py-4">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {currentResult.subjects.map((sub, index) => (
                <tr key={index} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-100 text-slate-500 rounded-lg group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                        <BookOpen size={16} />
                      </div>
                      <span className="font-semibold text-slate-800">{sub.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-900">{sub.obtained}</td>
                  <td className="px-6 py-4 text-slate-500">{sub.total}</td>
                  <td className="px-6 py-4">
                    <GradeBadge grade={sub.grade} />
                  </td>
                  <td className="px-6 py-4 w-48">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${getProgressBarColor(sub.grade)}`} 
                          style={{ width: `${(sub.obtained/sub.total)*100}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-medium text-slate-400">
                        {Math.round((sub.obtained/sub.total)*100)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            {/* Table Footer */}
            <tfoot className="bg-slate-50/50 border-t border-slate-200">
              <tr>
                <td className="px-6 py-4 font-bold text-slate-900">Total</td>
                <td className="px-6 py-4 font-bold text-indigo-600 text-lg">{stats.obtainedMarks}</td>
                <td className="px-6 py-4 font-bold text-slate-500">{stats.totalMarks}</td>
                <td colSpan={2}></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* --- 4. REMARKS SECTION --- */}
      <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex gap-3 text-amber-800 text-sm">
        <AlertCircle size={20} className="shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">Teacher's Remark:</p>
          <p className="opacity-90">John has shown exceptional improvement in Computer Science. However, more focus is needed in Physics to maintain the overall 'O' grade.</p>
        </div>
      </div>

    </div>
  );
};

// --- HELPER COMPONENTS ---

const GradeBadge = ({ grade }) => {
  const styles = {
    'O': 'bg-indigo-100 text-indigo-700 border-indigo-200',
    'A+': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'A': 'bg-green-50 text-green-700 border-green-200',
    'B+': 'bg-blue-50 text-blue-700 border-blue-200',
    'B': 'bg-yellow-50 text-yellow-700 border-yellow-200',
    'F': 'bg-red-50 text-red-700 border-red-200',
  };

  return (
    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold border ${styles[grade] || styles['B']}`}>
      {grade}
    </span>
  );
};

const getProgressBarColor = (grade) => {
  if (['O', 'A+'].includes(grade)) return 'bg-emerald-500';
  if (['A', 'B+'].includes(grade)) return 'bg-blue-500';
  if (['B'].includes(grade)) return 'bg-yellow-500';
  return 'bg-red-500';
};

// Custom SVG Wave for the card
const ResultWave = () => (
  <svg className="w-full h-full" viewBox="0 0 300 100" preserveAspectRatio="none">
    <defs>
      <linearGradient id="waveGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#818cf8" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path 
      d="M0,80 C50,80 50,20 100,40 C150,60 150,30 200,50 C250,70 250,10 300,30 V100 H0 Z" 
      fill="url(#waveGradient)" 
    />
    <path 
      d="M0,80 C50,80 50,20 100,40 C150,60 150,30 200,50 C250,70 250,10 300,30" 
      fill="none" 
      stroke="#6366f1" 
      strokeWidth="2" 
    />
  </svg>
);

export default StudentResultsTab;