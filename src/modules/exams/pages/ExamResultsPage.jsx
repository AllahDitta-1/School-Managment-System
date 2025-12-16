import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, Download, TrendingUp, Trophy, FileText, Eye, Loader2, Printer, Trash2, ArrowLeft, X 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Components
import Badge from '../../../components/ui/Badge';
import Checkbox from '../../../components/ui/Checkbox'; 
import ConfirmDialog from '../../../components/common/ConfirmDialog';

const ExamResultsPage = () => {
  const navigate = useNavigate();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // States
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedExam, setSelectedExam] = useState('All');
  const [selectedIds, setSelectedIds] = useState([]);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  
  // 👇 NEW STATE: Tracks which result is currently being viewed in the modal
  const [viewingResult, setViewingResult] = useState(null);

  // --- MOCK DATA ---
  useEffect(() => {
    setTimeout(() => {
      setResults([
        { id: 1, name: "Alice Johnson", roll: "101", class: "10-A", exam: "Mid Term", marks: 450, total: 500, percentage: 90, grade: "A+", status: "Pass", subjects: [{sub: 'Math', m: 95}, {sub: 'Eng', m: 88}, {sub: 'Sci', m: 92}] },
        { id: 2, name: "Bob Smith", roll: "102", class: "10-A", exam: "Mid Term", marks: 320, total: 500, percentage: 64, grade: "C", status: "Pass", subjects: [{sub: 'Math', m: 60}, {sub: 'Eng', m: 70}, {sub: 'Sci', m: 55}] },
        { id: 3, name: "Charlie Davis", roll: "103", class: "9-B", exam: "Final", marks: 180, total: 500, percentage: 36, grade: "F", status: "Fail", subjects: [{sub: 'Math', m: 30}, {sub: 'Eng', m: 40}, {sub: 'Sci', m: 35}] },
        { id: 4, name: "Diana Prince", roll: "104", class: "10-A", exam: "Mid Term", marks: 480, total: 500, percentage: 96, grade: "A+", status: "Pass", subjects: [{sub: 'Math', m: 99}, {sub: 'Eng', m: 95}, {sub: 'Sci', m: 98}] },
        { id: 5, name: "Ethan Hunt", roll: "105", class: "9-B", exam: "Final", marks: 410, total: 500, percentage: 82, grade: "A", status: "Pass", subjects: [{sub: 'Math', m: 80}, {sub: 'Eng', m: 85}, {sub: 'Sci', m: 82}] },
      ]);
      setLoading(false);
    }, 800);
  }, []);

  // --- ANALYTICS ---
  const stats = useMemo(() => {
    if (results.length === 0) return { passRate: 0, avgScore: 0, topper: 'N/A' };
    const passed = results.filter(r => r.status === 'Pass').length;
    const passRate = Math.round((passed / results.length) * 100);
    const avgScore = Math.round(results.reduce((acc, curr) => acc + curr.percentage, 0) / results.length);
    const topper = results.reduce((prev, current) => (prev.marks > current.marks) ? prev : current, results[0]);
    return { passRate, avgScore, topper };
  }, [results]);

  // --- FILTERING ---
  const filteredResults = results.filter(row => {
    const matchesSearch = row.name.toLowerCase().includes(searchTerm.toLowerCase()) || row.roll.includes(searchTerm);
    const matchesClass = selectedClass === 'All' || row.class.includes(selectedClass);
    const matchesExam = selectedExam === 'All' || row.exam === selectedExam;
    return matchesSearch && matchesClass && matchesExam;
  });

  // --- SELECTION LOGIC ---
  const isAllSelected = filteredResults.length > 0 && selectedIds.length === filteredResults.length;
  const isIndeterminate = selectedIds.length > 0 && selectedIds.length < filteredResults.length;

  const handleSelectAll = () => {
    if (isAllSelected) setSelectedIds([]);
    else setSelectedIds(filteredResults.map(r => r.id));
  };

  const handleSelectRow = (id) => {
    if (selectedIds.includes(id)) setSelectedIds(prev => prev.filter(itemId => itemId !== id));
    else setSelectedIds(prev => [...prev, id]);
  };

  // --- EXPORT & DELETE HANDLERS ---
  const exportToCSV = (data) => {
    const headers = ["Name,Roll No,Class,Exam,Marks,Total,Percentage,Grade,Status"];
    const csvRows = [headers.join(",")];
    data.forEach(row => csvRows.push([`"${row.name}"`, `"${row.roll}"`, `"${row.class}"`, `"${row.exam}"`, row.marks, row.total, `${row.percentage}%`, `"${row.grade}"`, `"${row.status}"`].join(",")));
    const blob = new Blob([csvRows.join("\n")], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `exam_results.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const confirmDelete = () => {
    setResults(results.filter(row => !selectedIds.includes(row.id)));
    setSelectedIds([]);
    setIsDeleteDialogOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* 1. REPORT CARD MODAL (The Eye Icon View) */}
      {viewingResult && (
        <ReportCardModal 
          result={viewingResult} 
          onClose={() => setViewingResult(null)} 
        />
      )}

      {/* 2. CONFIRM DIALOG */}
      <ConfirmDialog 
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Exam Results?"
        message={`Are you sure you want to delete ${selectedIds.length} record(s)?`}
        isDangerous={true}
      />

      {/* 3. HEADER (Hidden during Print) */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 print:hidden">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/exams')}
            className="p-2 bg-white border border-slate-200 rounded-full hover:bg-slate-100 transition-colors text-slate-500"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Exam Results</h1>
            <p className="text-slate-500 text-sm">View and manage student performance.</p>
          </div>
        </div>
        <button 
          onClick={() => exportToCSV(filteredResults)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-indigo-200"
        >
          <Download size={18} /> Export Full Report
        </button>
      </div>

      {/* 4. STATS (Hidden during Print) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print:hidden">
        <StatCard title="Pass Percentage" value={`${stats.passRate}%`} icon={TrendingUp} color="text-emerald-600" bg="bg-emerald-50" />
        <StatCard title="Average Score" value={`${stats.avgScore}%`} icon={FileText} color="text-blue-600" bg="bg-blue-50" />
        <StatCard title="Class Topper" value={stats.topper.name || 'N/A'} sub={`Score: ${stats.topper.percentage || 0}%`} icon={Trophy} color="text-amber-600" bg="bg-amber-50" />
      </div>

      {/* 5. BULK ACTIONS */}
      {selectedIds.length > 0 && (
        <div className="bg-indigo-50 border border-indigo-100 p-3 rounded-xl flex items-center justify-between animate-in slide-in-from-top-2 print:hidden">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-100 text-indigo-700 font-bold px-3 py-1 rounded-lg text-sm">{selectedIds.length} Selected</div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => window.print()} className="flex items-center gap-2 px-3 py-1.5 bg-white text-xs font-bold border border-indigo-200 rounded-lg text-indigo-600 hover:bg-indigo-100"><Printer size={14} /> Print</button>
            <button onClick={() => exportToCSV(filteredResults.filter(r => selectedIds.includes(r.id)))} className="flex items-center gap-2 px-3 py-1.5 bg-white text-xs font-bold border border-indigo-200 rounded-lg text-indigo-600 hover:bg-indigo-100"><Download size={14} /> Export</button>
            <button onClick={() => setIsDeleteDialogOpen(true)} className="flex items-center gap-2 px-3 py-1.5 bg-white text-xs font-bold border border-red-200 rounded-lg text-red-600 hover:bg-red-50"><Trash2 size={14} /> Delete</button>
          </div>
        </div>
      )}

      {/* 6. FILTERS */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center print:hidden">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Search by name or roll no..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-none rounded-xl font-medium text-slate-700 focus:ring-2 focus:ring-indigo-500/20" />
        </div>
        <div className="flex gap-3 w-full md:w-auto overflow-x-auto">
          <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 focus:ring-2 focus:ring-indigo-500"><option value="All">All Classes</option><option value="10">Class 10</option><option value="9">Class 9</option></select>
          <select value={selectedExam} onChange={(e) => setSelectedExam(e.target.value)} className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 focus:ring-2 focus:ring-indigo-500"><option value="All">All Exams</option><option value="Mid Term">Mid Term</option><option value="Final">Final Term</option></select>
        </div>
      </div>

      {/* 7. TABLE */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden print:border-none print:shadow-none">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200 text-xs uppercase text-slate-500 font-bold tracking-wider">
                <th className="px-6 py-4 w-12 print:hidden"><Checkbox checked={isAllSelected} indeterminate={isIndeterminate} onChange={handleSelectAll} /></th>
                <th className="px-6 py-4">Student Info</th>
                <th className="px-6 py-4">Class</th>
                <th className="px-6 py-4">Exam</th>
                <th className="px-6 py-4">Marks</th>
                <th className="px-6 py-4">Percentage</th>
                <th className="px-6 py-4">Grade</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right print:hidden">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan="9" className="py-12 text-center text-slate-400"><div className="flex items-center justify-center gap-2"><Loader2 className="animate-spin" size={20} /> Loading...</div></td></tr>
              ) : filteredResults.length === 0 ? (
                <tr><td colSpan="9" className="py-12 text-center text-slate-400 font-medium">No results found.</td></tr>
              ) : (
                filteredResults.map((row) => (
                  <tr key={row.id} className={`hover:bg-slate-50/50 transition-colors group ${selectedIds.includes(row.id) ? 'bg-indigo-50/30' : ''}`}>
                    <td className="px-6 py-4 print:hidden"><Checkbox checked={selectedIds.includes(row.id)} onChange={() => handleSelectRow(row.id)} /></td>
                    <td className="px-6 py-4"><div><p className="font-bold text-slate-800 text-sm">{row.name}</p><p className="text-xs text-slate-500 font-mono">#{row.roll}</p></div></td>
                    <td className="px-6 py-4 text-sm font-semibold text-slate-600">{row.class}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{row.exam}</td>
                    <td className="px-6 py-4 font-mono text-sm"><span className="font-bold text-slate-800">{row.marks}</span><span className="text-slate-400">/{row.total}</span></td>
                    <td className="px-6 py-4"><div className="flex items-center gap-2"><div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden print:border print:border-gray-300"><div className={`h-full rounded-full ${row.percentage >= 50 ? 'bg-indigo-500' : 'bg-red-500'} print:bg-black`} style={{ width: `${row.percentage}%` }}></div></div><span className="text-xs font-bold text-slate-700">{row.percentage}%</span></div></td>
                    <td className="px-6 py-4"><Badge variant="neutral" className="font-mono">{row.grade}</Badge></td>
                    <td className="px-6 py-4"><Badge variant={row.status === 'Pass' ? 'success' : 'danger'}>{row.status}</Badge></td>
                    <td className="px-6 py-4 text-right print:hidden">
                      
                      {/* 👇 THIS IS THE EYE BUTTON ACTION */}
                      <button 
                        onClick={() => setViewingResult(row)} // Sets the state to open modal
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all" 
                        title="View Full Report"
                      >
                        <Eye size={18} />
                      </button>

                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- HELPER COMPONENTS ---

// 1. STAT CARD
const StatCard = ({ title, value, sub, icon: Icon, color, bg }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between">
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{title}</p>
      <h3 className={`text-2xl font-black mt-1 ${color.replace('text-', 'text-slate-900 ')}`}>{value}</h3>
      {sub && <p className="text-xs font-medium text-slate-500 mt-1">{sub}</p>}
    </div>
    <div className={`p-3 rounded-xl ${bg} ${color}`}><Icon size={24} /></div>
  </div>
);

// 2. REPORT CARD MODAL (NEW)
const ReportCardModal = ({ result, onClose }) => {
  if (!result) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h2 className="text-lg font-bold text-slate-800">Student Report Card</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full text-slate-500 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Modal Body (Scrollable) */}
        <div className="p-8 overflow-y-auto bg-white">
          
          {/* School Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-indigo-700 uppercase tracking-wide">Springfield High School</h1>
            <p className="text-slate-500 text-sm">123 Education Lane, Knowledge City</p>
            <div className="mt-4 inline-block px-4 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-full uppercase tracking-wider border border-slate-200">
              {result.exam} Result
            </div>
          </div>

          {/* Student Details Grid */}
          <div className="grid grid-cols-2 gap-6 mb-8 bg-slate-50 p-6 rounded-xl border border-slate-100">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Student Name</p>
              <p className="text-lg font-bold text-slate-900">{result.name}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-slate-400 uppercase">Roll Number</p>
              <p className="text-lg font-mono font-bold text-slate-900">{result.roll}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Class</p>
              <p className="text-sm font-semibold text-slate-700">{result.class}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-slate-400 uppercase">Result Status</p>
              <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold mt-1
                ${result.status === 'Pass' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                {result.status}
              </span>
            </div>
          </div>

          {/* Marks Table */}
          <table className="w-full mb-8 border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-900 text-left">
                <th className="py-2 text-sm font-bold text-slate-900 uppercase">Subject</th>
                <th className="py-2 text-right text-sm font-bold text-slate-900 uppercase">Total</th>
                <th className="py-2 text-right text-sm font-bold text-slate-900 uppercase">Obtained</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {/* Mock Subjects if not present in data */}
              {(result.subjects || [{sub: 'Mathematics', m: 0}, {sub: 'Science', m: 0}]).map((s, i) => (
                <tr key={i}>
                  <td className="py-3 text-sm font-medium text-slate-600">{s.sub}</td>
                  <td className="py-3 text-right text-sm text-slate-400">100</td>
                  <td className="py-3 text-right text-sm font-bold text-slate-900">{s.m}</td>
                </tr>
              ))}
              <tr className="bg-slate-50 font-bold border-t border-slate-300">
                <td className="py-3 pl-3 text-slate-900">Total</td>
                <td className="py-3 text-right text-slate-900">{result.total}</td>
                <td className="py-3 text-right text-indigo-700">{result.marks}</td>
              </tr>
            </tbody>
          </table>

          {/* Remarks */}
          <div className="mb-8">
            <p className="text-xs font-bold text-slate-400 uppercase mb-2">Remarks</p>
            <p className="text-sm text-slate-600 italic">
              {result.percentage >= 90 ? "Excellent performance! Keep it up." : 
               result.percentage >= 70 ? "Good job, but room for improvement." : 
               "Needs to work harder in upcoming exams."}
            </p>
          </div>

          {/* Signature */}
          <div className="flex justify-end mt-12 pt-8 border-t border-slate-200">
            <div className="text-center">
              <div className="w-32 border-b border-slate-400 mb-2"></div>
              <p className="text-xs font-bold text-slate-400 uppercase">Principal Signature</p>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Close
          </button>
          <button 
            onClick={() => window.print()} 
            className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-md transition-colors flex items-center gap-2"
          >
            <Printer size={16} /> Print Report
          </button>
        </div>

      </div>
    </div>
  );
};

export default ExamResultsPage;