import React, { useState } from "react";
import {
  Trophy,
  TrendingUp,
  Download,
  Share2,
  ChevronDown,
  Zap,
  Target,
  MoreHorizontal,
} from "lucide-react";

// --- MOCK DATA ---
const RESULTS = {
  midterm: {
    title: "Mid-Term Examination 2024",
    grade: "A+",
    percentage: 92,
    rank: 3,
    totalStudents: 45,
    subjects: [
      { name: "Math", score: 95, average: 78, total: 100, grade: "O" },
      { name: "Physics", score: 88, average: 72, total: 100, grade: "A+" },
      { name: "Chem", score: 91, average: 75, total: 100, grade: "O" },
      { name: "Eng", score: 85, average: 80, total: 100, grade: "A" },
      { name: "Comp", score: 98, average: 85, total: 100, grade: "O" },
    ],
  },
};

const StudentPortalResultsPage = () => {
  const [term, setTerm] = useState("midterm");
  const data = RESULTS[term];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 animate-in fade-in duration-700">
      {/* --- HEADER --- */}
      <div className="flex flex-col sm:flex-row justify-between items-end border-b border-slate-200 pb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Academic Results
          </h1>
          <p className="text-slate-500 mt-1">
            Detailed analysis & performance curve.
          </p>
        </div>
        <div className="relative group">
          <select className="appearance-none pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 shadow-sm focus:ring-2 focus:ring-indigo-500 cursor-pointer min-w-[180px] transition-all hover:border-indigo-300">
            <option value="midterm">Mid-Term 2024</option>
            <option value="final">Finals 2023</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
        </div>
      </div>

      {/* --- 1. HERO SECTION (Grade + Graph) --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Grade Card */}
        <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl shadow-slate-200 flex flex-col justify-between min-h-[300px]">
          <div className="relative z-10">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">
                  Overall Grade
                </p>
                <h2 className="text-7xl font-black tracking-tighter text-white">
                  {data.grade}
                </h2>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 text-center min-w-[80px]">
                <span className="text-[10px] font-bold text-slate-300 uppercase block">
                  Rank
                </span>
                <span className="text-2xl font-bold text-white">
                  #{data.rank}
                </span>
              </div>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-bold">
              <TrendingUp size={14} /> +4.2% Improved vs last term
            </div>
          </div>

          <div className="relative z-10 mt-auto pt-8">
            <div className="flex justify-between text-xs font-medium text-slate-400 mb-2">
              <span>Performance Score</span>
              <span>{data.percentage}%</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 w-[92%] rounded-full shadow-[0_0_15px_rgba(99,102,241,0.5)]"></div>
            </div>
          </div>

          {/* Decor */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600 rounded-full blur-[120px] opacity-20"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-pink-600 rounded-full blur-[100px] opacity-20"></div>
        </div>

        {/* PRO PERFORMANCE GRAPH */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <Zap size={18} className="text-amber-500" /> Subject Performance
            </h3>
            <div className="flex items-center gap-4 text-xs font-medium">
              <div className="flex items-center gap-1.5 text-slate-500">
                <div className="w-2 h-2 rounded-full bg-slate-300"></div> Class
                Avg
              </div>
              <div className="flex items-center gap-1.5 text-indigo-600">
                <div className="w-2 h-2 rounded-full bg-indigo-600"></div> You
              </div>
            </div>
          </div>

          <div className="flex-1 w-full h-full relative min-h-[200px]">
            <PerformanceGraph subjects={data.subjects} />
          </div>
        </div>
      </div>

      {/* --- 2. SUBJECT MASTERY GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.subjects.map((sub, index) => (
          <div
            key={index}
            className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all group cursor-default"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-bold text-slate-800">{sub.name}</h4>
                <p className="text-xs text-slate-500">Code: 10{index + 1}</p>
              </div>
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                  sub.grade === "O"
                    ? "bg-indigo-100 text-indigo-700"
                    : sub.grade === "A+"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {sub.grade}
              </div>
            </div>

            <div className="flex items-end gap-1 mb-2">
              <span className="text-3xl font-bold text-slate-900">
                {sub.score}
              </span>
              <span className="text-sm text-slate-400 mb-1">/ {sub.total}</span>
            </div>

            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${
                  sub.score >= 90 ? "bg-indigo-500" : "bg-emerald-500"
                }`}
                style={{ width: `${(sub.score / sub.total) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}

        {/* Achievements Card (Appears as 6th item) */}
        <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-2xl p-5 shadow-sm flex flex-col justify-center items-center text-center">
          <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-3 text-2xl">
            🏆
          </div>
          <h4 className="font-bold text-indigo-900">Top Performer</h4>
          <p className="text-xs text-indigo-700/80 mt-1 mb-4 px-4">
            You scored higher than 95% of your class in Mathematics.
          </p>
          <button className="text-xs font-bold bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
            View Certificate
          </button>
        </div>
      </div>

      {/* --- 3. FOOTER ACTIONS --- */}
      <div className="flex justify-end gap-4 border-t border-slate-100 pt-8">
        <button className="px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2">
          <Share2 size={16} /> Share
        </button>
        <button className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-sm shadow-lg shadow-slate-200 transition-all flex items-center justify-center gap-2">
          <Download size={16} /> Download Report PDF
        </button>
      </div>
    </div>
  );
};

// --- CUSTOM GRAPH COMPONENT (SVG) ---
const PerformanceGraph = ({ subjects }) => {
  // Convert Data to SVG Points
  // X: Distribute evenly (0 to 100%)
  // Y: Invert Score (100 score = 0 y, 0 score = 100 y)

  const width = 100;
  const height = 50;

  const getPoints = (key) =>
    subjects
      .map((sub, i) => {
        const x = (i / (subjects.length - 1)) * width;
        const y = height - (sub[key] / 100) * height;
        return `${x},${y}`;
      })
      .join(" ");

  const myPoints = getPoints("score");
  const avgPoints = getPoints("average");

  return (
    <div className="w-full h-full relative group">
      {/* Grid Lines */}
      <div className="absolute inset-0 flex flex-col justify-between text-[10px] text-slate-300 font-mono">
        <div className="w-full border-b border-slate-100 border-dashed"></div>
        <div className="w-full border-b border-slate-100 border-dashed"></div>
        <div className="w-full border-b border-slate-100 border-dashed"></div>
        <div className="w-full border-b border-slate-100 border-dashed"></div>
        <div className="w-full border-b border-slate-100 border-dashed"></div>
      </div>

      {/* The Chart */}
      <svg
        className="w-full h-full visible overflow-visible"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
      >
        {/* Class Average Line (Dashed) */}
        <polyline
          points={avgPoints}
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="1.5"
          strokeDasharray="4"
          vectorEffect="non-scaling-stroke"
        />

        {/* My Score Area (Gradient) */}
        <defs>
          <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={`M 0 ${height} L ${myPoints.split(" ")[0]} L ${myPoints.replace(
            /,/g,
            " "
          )} L ${width} ${height} Z`}
          fill="url(#scoreGradient)"
        />

        {/* My Score Line */}
        <polyline
          points={myPoints}
          fill="none"
          stroke="#6366f1"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="drop-shadow-md"
        />

        {/* Dots */}
        {subjects.map((sub, i) => {
          const x = (i / (subjects.length - 1)) * width;
          const y = height - (sub.score / 100) * height;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="1.5"
              fill="white"
              stroke="#6366f1"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              className="cursor-pointer hover:r-2 transition-all"
            >
              <title>
                {sub.name}: {sub.score}
              </title>
            </circle>
          );
        })}
      </svg>

      {/* X-Axis Labels */}
      <div className="flex justify-between mt-2 text-xs font-bold text-slate-400 uppercase">
        {subjects.map((s) => (
          <span key={s.name}>{s.name}</span>
        ))}
      </div>
    </div>
  );
};

export default StudentPortalResultsPage;
