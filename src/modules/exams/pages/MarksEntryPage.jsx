import React, { useState, useEffect } from 'react';
import { Save, Search, User, Award, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { useExams } from '../../../store/ExamContext';
import { useClasses } from '../../../store/ClassContext';
import { useSubjects } from '../../../store/SubjectContext';
import { useStudents } from '../../../store/StudentContext';
import { useResults } from '../../../store/ResultContext';

const MarksEntryPage = () => {
  const { exams } = useExams();
  const { classes } = useClasses();
  const { subjects } = useSubjects();
  const { students } = useStudents();
  const { results, addResults } = useResults();

  const [selectedExam, setSelectedExam] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  
  const [studentMarks, setStudentMarks] = useState({});
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // New State for Live Statistics
  const [stats, setStats] = useState({ avg: 0, highest: 0, passCount: 0 });

  // 1. Load Students when Class is selected
  useEffect(() => {
    if (selectedClass) {
      const classInfo = classes.find(c => c.id === parseInt(selectedClass));
      if (classInfo) {
        // Filter students matching the class string logic
        const list = students.filter(s => 
          s.class === classInfo.name.replace('Class ', '') && 
          s.section === classInfo.section
        );
        setFilteredStudents(list);
        
        // Pre-fill existing marks if available
        const initialMarks = {};
        list.forEach(s => {
          const existing = results.find(r => 
            r.examId === parseInt(selectedExam) && 
            r.studentId === s.id &&
            r.subjectId === parseInt(selectedSubject)
          );
          if(existing) initialMarks[s.id] = existing.marks;
        });
        setStudentMarks(initialMarks);
      }
    } else {
      setFilteredStudents([]);
    }
  }, [selectedClass, selectedExam, selectedSubject, classes, students, results]);

  // 2. Live Calculation of Stats (Whenever marks change)
  useEffect(() => {
    const marksArray = Object.values(studentMarks).map(m => parseInt(m) || 0);
    
    if (marksArray.length > 0 && filteredStudents.length > 0) {
      const total = marksArray.reduce((a, b) => a + b, 0);
      const avg = Math.round(total / marksArray.length); // Average of entered marks
      const highest = Math.max(...marksArray);
      const pass = marksArray.filter(m => m >= 40).length; // Assume 40 is pass mark
      
      setStats({ avg, highest, passCount: pass });
    } else {
      setStats({ avg: 0, highest: 0, passCount: 0 });
    }
  }, [studentMarks, filteredStudents]);

  const handleMarkChange = (studentId, value) => {
    // Validation: Ensure marks are between 0 and 100
    let val = parseInt(value);
    if (val > 100) val = 100;
    if (val < 0) val = 0;
    
    setStudentMarks(prev => ({ ...prev, [studentId]: val }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    const newResults = filteredStudents.map(s => ({
      id: Date.now() + s.id,
      examId: parseInt(selectedExam),
      classId: parseInt(selectedClass),
      subjectId: parseInt(selectedSubject),
      studentId: s.id,
      marks: parseInt(studentMarks[s.id] || 0),
      total: 100
    }));

    addResults(newResults);

    setTimeout(() => {
      setIsLoading(false);
      alert('Marks saved successfully!');
    }, 800);
  };

  // Visual Helper: Green for Pass, Red for Fail, Gray for Empty
  const getCardStyle = (marks) => {
    if (marks === undefined || marks === '') return 'border-gray-200';
    if (parseInt(marks) >= 40) return 'border-green-500 bg-green-50 ring-1 ring-green-500';
    return 'border-red-400 bg-red-50 ring-1 ring-red-400';
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-24">
      
      {/* Header & Controls */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Marks Entry</h1>
            <p className="text-gray-500 text-sm">Select exam details to start grading students.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select 
            label="Exam Session" 
            value={selectedExam} 
            onChange={(e) => setSelectedExam(e.target.value)}
            options={exams.map(e => ({ value: e.id, label: e.title }))}
            placeholder="Select Exam"
          />
          <Select 
            label="Target Class" 
            value={selectedClass} 
            onChange={(e) => setSelectedClass(e.target.value)}
            options={classes.map(c => ({ value: c.id, label: `${c.name} - ${c.section}` }))}
            placeholder="Select Class"
          />
          <Select 
            label="Subject" 
            value={selectedSubject} 
            onChange={(e) => setSelectedSubject(e.target.value)}
            options={subjects.map(s => ({ value: s.id, label: s.name }))}
            placeholder="Select Subject"
          />
        </div>
      </div>

      {/* Live Stats Bar (Visible only when students load) */}
      {filteredStudents.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-600 text-white p-4 rounded-xl shadow-lg flex justify-between items-center">
            <div>
              <p className="text-blue-200 text-xs font-bold uppercase">Class Average</p>
              <h3 className="text-3xl font-bold">{stats.avg}%</h3>
            </div>
            <TrendingUp className="opacity-80 w-8 h-8" />
          </div>
          <div className="bg-purple-600 text-white p-4 rounded-xl shadow-lg flex justify-between items-center">
            <div>
              <p className="text-purple-200 text-xs font-bold uppercase">Highest Score</p>
              <h3 className="text-3xl font-bold">{stats.highest}</h3>
            </div>
            <Award className="opacity-80 w-8 h-8" />
          </div>
          <div className="bg-emerald-600 text-white p-4 rounded-xl shadow-lg flex justify-between items-center">
            <div>
              <p className="text-emerald-200 text-xs font-bold uppercase">Passing Students</p>
              <h3 className="text-3xl font-bold">{stats.passCount} <span className="text-lg opacity-60 font-normal">/ {filteredStudents.length}</span></h3>
            </div>
            <CheckCircle className="opacity-80 w-8 h-8" />
          </div>
        </div>
      )}

      {/* Student Cards Grid */}
      {selectedExam && selectedClass && selectedSubject ? (
        <form onSubmit={handleSubmit}>
          
          {filteredStudents.length === 0 ? (
            <div className="bg-white p-16 text-center rounded-xl border border-dashed border-gray-300">
              <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No Students Found</h3>
              <p className="text-gray-500">There are no students enrolled in this class section.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredStudents.map((student) => {
                const marks = studentMarks[student.id];
                const isPass = marks >= 40;

                return (
                  <div 
                    key={student.id} 
                    className={`
                      relative bg-white rounded-xl p-5 shadow-sm border-2 transition-all duration-200 
                      ${getCardStyle(marks)}
                    `}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-600 font-bold">
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-800 text-sm">{student.name}</h4>
                          <p className="text-xs text-gray-500">Roll No: {student.rollNumber}</p>
                        </div>
                      </div>
                      {marks !== undefined && (
                        <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${isPass ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                          {isPass ? 'Pass' : 'Fail'}
                        </span>
                      )}
                    </div>

                    <div className="mt-6">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Marks Obtained</label>
                      <div className="flex items-end gap-2 mt-1">
                        <input 
                          type="number" 
                          min="0" 
                          max="100"
                          placeholder="00"
                          className="w-full bg-transparent text-4xl font-bold text-gray-800 outline-none border-b-2 border-gray-300 focus:border-blue-500 p-0"
                          value={marks || ''}
                          onChange={(e) => handleMarkChange(student.id, e.target.value)}
                          required
                        />
                        <span className="text-gray-400 font-medium mb-2">/ 100</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Floating Save Bar (Sticky Bottom) */}
          {filteredStudents.length > 0 && (
            <div className="fixed bottom-6 left-0 right-0 flex justify-center z-50">
              <div className="bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-6 hover:scale-105 transition-transform cursor-default">
                <div className="flex flex-col">
                  <span className="text-xs text-gray-400 uppercase font-bold">Students Graded</span>
                  <span className="font-bold">{Object.keys(studentMarks).length} / {filteredStudents.length}</span>
                </div>
                <div className="h-8 w-px bg-gray-700"></div>
                <button 
                  type="submit" 
                  disabled={isLoading}
                  className="flex items-center font-bold text-white bg-green-600 hover:bg-green-500 px-4 py-2 rounded-full transition-colors"
                >
                  {isLoading ? 'Saving...' : (
                    <>
                      <Save className="w-4 h-4 mr-2" /> Save Results
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

        </form>
      ) : (
        // Empty State
        <div className="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
          <div className="p-4 bg-white rounded-full shadow-sm mb-4">
            <Search className="w-8 h-8 text-indigo-500" />
          </div>
          <h2 className="text-lg font-medium text-gray-900">Ready to Grade?</h2>
          <p className="text-gray-500 max-w-sm text-center mt-1">
            Please select an <strong>Exam</strong>, <strong>Class</strong>, and <strong>Subject</strong> from the dropdowns above to load the student list.
          </p>
        </div>
      )}
    </div>
  );
};

export default MarksEntryPage;