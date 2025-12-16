import React, { useState, useRef } from 'react';
import { 
  BookOpen, Printer, Settings, CheckCircle2, 
  Layers, ArrowRight, RefreshCw, FileText 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// --- MOCK DATABASE OF BOOKS ---
const SUBJECT_DATA = {
  'Mathematics': {
    book: 'Mathematics 10th (PTB)',
    chapters: [
      { id: 1, name: 'Quadratic Equations' },
      { id: 2, name: 'Theory of Quadratic Equations' },
      { id: 3, name: 'Variations' },
      { id: 4, name: 'Partial Fractions' },
      { id: 5, name: 'Sets and Functions' },
      { id: 6, name: 'Basic Statistics' },
      { id: 7, name: 'Introduction to Trigonometry' },
    ]
  },
  'Physics': {
    book: 'Physics 10th (PTB)',
    chapters: [
      { id: 10, name: 'Simple Harmonic Motion' },
      { id: 11, name: 'Sound' },
      { id: 12, name: 'Geometrical Optics' },
      { id: 13, name: 'Electrostatics' },
      { id: 14, name: 'Current Electricity' },
    ]
  }
};

const ExamGeneratorPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Config, 2: Preview
  const [config, setConfig] = useState({
    subject: 'Mathematics',
    class: '10th',
    time: '2 Hours',
    totalMarks: 60,
    selectedChapters: [],
    mcqCount: 10,
    shortCount: 15, // Total available, student does x
    longCount: 3
  });

  const subjectInfo = SUBJECT_DATA[config.subject];

  const toggleChapter = (id) => {
    setConfig(prev => ({
      ...prev,
      selectedChapters: prev.selectedChapters.includes(id)
        ? prev.selectedChapters.filter(c => c !== id)
        : [...prev, id]
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto pb-20 animate-in fade-in">
      
      {/* HEADER (Hidden when printing) */}
      <div className="flex justify-between items-end mb-8 print:hidden">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Paper Generator</h1>
          <p className="text-slate-500 mt-1">Create professional board-style assessments.</p>
        </div>
        <div className="flex gap-3">
          {step === 2 && (
            <button 
              onClick={() => setStep(1)}
              className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 font-bold text-sm hover:bg-white transition-all"
            >
              Edit Configuration
            </button>
          )}
        </div>
      </div>

      {/* --- STEP 1: CONFIGURATION --- */}
      {step === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT: SETTINGS */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-4">
                <Settings size={18} className="text-indigo-600" /> Paper Settings
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Subject</label>
                  <select 
                    value={config.subject}
                    onChange={(e) => setConfig({...config, subject: e.target.value, selectedChapters: []})}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {Object.keys(SUBJECT_DATA).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Paper Duration</label>
                  <input 
                    type="text" value={config.time} onChange={(e) => setConfig({...config, time: e.target.value})}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Total Marks</label>
                  <input 
                    type="number" value={config.totalMarks} onChange={(e) => setConfig({...config, totalMarks: e.target.value})}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-4">
                <Layers size={18} className="text-emerald-600" /> Question Pattern
              </h3>
              
              <div className="space-y-4">
                <Counter label="MCQs (1 Mark each)" value={config.mcqCount} onChange={(v) => setConfig({...config, mcqCount: v})} />
                <Counter label="Short Questions (2 Marks)" value={config.shortCount} onChange={(v) => setConfig({...config, shortCount: v})} />
                <Counter label="Long Questions (5 Marks)" value={config.longCount} onChange={(v) => setConfig({...config, longCount: v})} />
              </div>
            </div>
          </div>

          {/* RIGHT: CHAPTER SELECTION */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col">
             <div className="flex justify-between items-center mb-6">
               <div>
                 <h2 className="text-xl font-bold text-slate-900">Select Chapters</h2>
                 <p className="text-sm text-slate-500">{subjectInfo.book}</p>
               </div>
               <div className="text-sm font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg">
                 {config.selectedChapters.length} Selected
               </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
               {subjectInfo.chapters.map((chap) => {
                 const isSelected = config.selectedChapters.includes(chap.id);
                 return (
                   <button
                     key={chap.id}
                     onClick={() => toggleChapter(chap.id)}
                     className={`
                       flex items-center justify-between p-4 rounded-xl border transition-all text-left
                       ${isSelected 
                         ? 'border-indigo-600 bg-indigo-50 text-indigo-900 shadow-sm' 
                         : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50 text-slate-600'}
                     `}
                   >
                     <span className="font-bold text-sm">Ch {chap.id}: {chap.name}</span>
                     {isSelected && <CheckCircle2 size={18} className="text-indigo-600" />}
                   </button>
                 )
               })}
             </div>

             <div className="mt-auto pt-6 border-t border-slate-100 flex justify-end">
               <button 
                 disabled={config.selectedChapters.length === 0}
                 onClick={() => setStep(2)}
                 className="bg-slate-900 disabled:bg-slate-300 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-slate-200 flex items-center gap-2 hover:bg-slate-800 transition-all"
               >
                 Generate Paper <ArrowRight size={18} />
               </button>
             </div>
          </div>
        </div>
      )}

      {/* --- STEP 2: PREVIEW & PRINT --- */}
      {step === 2 && (
        <div className="animate-in slide-in-from-bottom-8 duration-500">
          
          {/* Action Bar (Hidden on Print) */}
          <div className="flex justify-center mb-8 print:hidden">
             <button 
               onClick={handlePrint}
               className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold shadow-xl shadow-indigo-200 hover:scale-105 transition-transform flex items-center gap-2"
             >
               <Printer size={20} /> Print Paper
             </button>
          </div>

          {/* THE REAL PAPER (A4 Sized) */}
          <div className="bg-white mx-auto shadow-2xl print:shadow-none p-[1cm] max-w-[21cm] min-h-[29.7cm] relative">
            
            {/* Header */}
            <div className="text-center border-b-2 border-black pb-4 mb-6">
              <h1 className="text-2xl font-black uppercase tracking-widest mb-1">Springfield High School</h1>
              <h2 className="text-lg font-bold uppercase text-slate-700 mb-4">{config.subject} Assessment</h2>
              
              <div className="flex justify-between text-sm font-bold border-t border-black pt-2">
                <span>Class: {config.class}</span>
                <span>Time: {config.time}</span>
                <span>Max Marks: {config.totalMarks}</span>
              </div>
            </div>

            {/* Student Info Area */}
            <div className="flex justify-between text-sm mb-8 font-medium">
              <div className="w-1/3">Name: ______________________</div>
              <div className="w-1/3 text-center">Roll No: ______________________</div>
              <div className="w-1/3 text-right">Date: ______________________</div>
            </div>

            {/* Section A: MCQs */}
            <div className="mb-8">
              <h3 className="text-md font-bold uppercase border-b border-black mb-4 inline-block pr-4">
                Q.1 Choose the correct answer. ({config.mcqCount} x 1 = {config.mcqCount})
              </h3>
              <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
                {Array.from({ length: config.mcqCount }).map((_, i) => (
                  <div key={i} className="break-inside-avoid">
                    <p className="font-semibold mb-1">({i+1}) Lorem ipsum dolor sit amet consectetur?</p>
                    <div className="flex gap-4 text-xs">
                      <span>(a) Option A</span>
                      <span>(b) Option B</span>
                      <span>(c) Option C</span>
                      <span>(d) Option D</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section B: Short Questions */}
            <div className="mb-8">
              <h3 className="text-md font-bold uppercase border-b border-black mb-4 inline-block pr-4">
                Q.2 Write short answers. (Any {Math.round(config.shortCount * 0.7)})
              </h3>
              <div className="grid grid-cols-2 gap-x-8 gap-y-6 text-sm">
                {Array.from({ length: config.shortCount }).map((_, i) => (
                  <div key={i} className="break-inside-avoid">
                    <p className="font-medium"><span className="font-bold mr-1">({i+1})</span> Define standard quadratic equation with example.</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Section C: Long Questions */}
            <div>
              <h3 className="text-md font-bold uppercase border-b border-black mb-4 inline-block pr-4">
                Q.3 Attempt Detailed Answers.
              </h3>
              <div className="space-y-8 text-sm">
                {Array.from({ length: config.longCount }).map((_, i) => (
                  <div key={i} className="break-inside-avoid">
                    <p className="font-bold mb-2">Question {i+3}:</p>
                    <p className="mb-2">(a) Solve the following system of linear equations using Cramer's Rule. (4)</p>
                    <p>(b) Derive the quadratic formula. (4)</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
               <img src="/path/to/logo.png" className="w-96 grayscale" alt="Watermark" />
            </div>

            <div className="absolute bottom-4 left-0 w-full text-center text-[10px] text-slate-400">
              Generated via SchoolMS • Good Luck!
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

// Helper for Counters
const Counter = ({ label, value, onChange }) => (
  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200">
    <span className="text-xs font-bold text-slate-600">{label}</span>
    <div className="flex items-center gap-3">
      <button onClick={() => onChange(Math.max(0, value - 1))} className="w-6 h-6 rounded bg-white shadow text-slate-600 hover:bg-slate-100 font-bold">-</button>
      <span className="text-sm font-bold w-4 text-center">{value}</span>
      <button onClick={() => onChange(value + 1)} className="w-6 h-6 rounded bg-white shadow text-indigo-600 hover:bg-indigo-50 font-bold">+</button>
    </div>
  </div>
);

export default ExamGeneratorPage;