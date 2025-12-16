import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Users, 
  Search, 
  Filter, 
  Download, 
  MoreHorizontal, 
  UserCheck, 
  Calendar,
  FileText,
  Loader2 
} from 'lucide-react';

const ClassDetailsPage = () => {
  const { id } = useParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // States for button actions
  const [isExporting, setIsExporting] = useState(false);

  // --- MOCK DATA ---
  useEffect(() => {
    setTimeout(() => {
      setStudents([
        { id: 101, name: "Alice Johnson", rollNo: "A-01", gender: "Female", attendance: 95, grade: "A" },
        { id: 102, name: "Bob Smith", rollNo: "A-02", gender: "Male", attendance: 88, grade: "B+" },
        { id: 103, name: "Charlie Davis", rollNo: "A-03", gender: "Male", attendance: 92, grade: "A-" },
        { id: 104, name: "Diana Prince", rollNo: "A-04", gender: "Female", attendance: 76, grade: "C" },
        { id: 105, name: "Ethan Hunt", rollNo: "A-05", gender: "Male", attendance: 98, grade: "A+" },
      ]);
      setLoading(false);
    }, 600);
  }, [id]);

  // Filter Logic
  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.rollNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- FUNCTION: HANDLE CSV EXPORT ---
  const handleExport = () => {
    setIsExporting(true);

    setTimeout(() => {
      // 1. Define Headers
      const headers = ["Roll No", "Name", "Gender", "Attendance (%)", "Grade"];
      
      // 2. Format Rows
      const rows = filteredStudents.map(student => 
        [student.rollNo, student.name, student.gender, student.attendance, student.grade].join(",")
      );

      // 3. Combine content
      const csvContent = [headers.join(","), ...rows].join("\n");

      // 4. Create Blob and Download Link
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `Class_${id}_Student_List.csv`);
      document.body.appendChild(link);
      
      // 5. Trigger Download
      link.click();
      
      // 6. Cleanup
      document.body.removeChild(link);
      setIsExporting(false);
    }, 1000); // Fake delay for UX
  };

  // --- FUNCTION: HANDLE REPORT GENERATION ---
  const handleReport = () => {
    // In a real app, this might navigate to a specific analytics page or open a PDF
    const confirmReport = window.confirm(`Generate detailed performance report for Class ${id}?`);
    if(confirmReport) {
      alert("Report generation started. You will be notified when it is ready.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* --- 1. HEADER SECTION --- */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <Link 
            to="/classes" 
            className="p-2 bg-white border border-gray-200 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-50 transition"
          >
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Grade 10 - Section A</h1>
            <p className="text-sm text-gray-500">Class ID: #{id} • Session 2023-24</p>
          </div>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={handleReport}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition active:scale-95"
          >
            <FileText size={16} /> Reports
          </button>
          
          <button 
            onClick={handleExport}
            disabled={isExporting || loading}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isExporting ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Download size={16} />
            )}
            {isExporting ? 'Exporting...' : 'Export CSV'}
          </button>
        </div>
      </div>

      {/* --- 2. INFO CARDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Students */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Students</p>
            <h3 className="text-2xl font-bold text-gray-900">{students.length}</h3>
          </div>
        </div>

        {/* Attendance */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Avg. Attendance</p>
            <h3 className="text-2xl font-bold text-gray-900">89.5%</h3>
          </div>
        </div>

        {/* Class Teacher */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600">
            <UserCheck size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Class Teacher</p>
            <h3 className="text-lg font-bold text-gray-900">Mr. Anderson</h3>
          </div>
        </div>
      </div>

      {/* --- 3. STUDENT TABLE --- */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row justify-between gap-4 bg-gray-50">
          <h3 className="text-lg font-bold text-gray-800">Student List</h3>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search by name or roll..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
              />
            </div>
            <button className="p-2 bg-white border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100">
              <Filter size={18} />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold">
                <th className="px-6 py-4">Roll No</th>
                <th className="px-6 py-4">Student Name</th>
                <th className="px-6 py-4">Gender</th>
                <th className="px-6 py-4">Attendance</th>
                <th className="px-6 py-4">Grade</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan="6" className="px-6 py-8 text-center text-gray-500">Loading...</td></tr>
              ) : filteredStudents.length === 0 ? (
                <tr><td colSpan="6" className="px-6 py-8 text-center text-gray-500">No students found.</td></tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-mono text-gray-600">{student.rollNo}</td>
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {student.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{student.gender}</td>
                    <td className="px-6 py-4">
                      {/* Progress Bar */}
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-gray-200 rounded-full">
                          <div 
                            className={`h-2 rounded-full ${student.attendance >= 90 ? 'bg-green-500' : 'bg-yellow-500'}`} 
                            style={{ width: `${student.attendance}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-semibold text-gray-600">{student.attendance}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold
                        ${student.grade.startsWith('A') ? 'bg-green-100 text-green-700' : 
                          student.grade.startsWith('B') ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}
                      `}>
                        {student.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-gray-400 hover:text-blue-600 p-1">
                        <MoreHorizontal size={18} />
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

export default ClassDetailsPage;