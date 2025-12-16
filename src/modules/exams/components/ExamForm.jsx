import React, { useState } from "react";
import {
  Save,
  Calendar,
  Clock,
  FileText,
  BookOpen,
  Hash,
  Layers,
} from "lucide-react";
import Button from "../../../components/ui/Button";
const ExamForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    title: "",
    examType: "Monthly Test", // Monthly, Mid, Annual
    syllabusScope: "Chapter", // Chapter, Half Book, Full Book
    subject: "",
    class: "",
    chapterNumber: "", // Only if 'Chapter' is selected
    date: "",
    totalMarks: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
    >
      {/* Header */}
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Schedule Assessment
          </h2>
          <p className="text-xs text-slate-500">
            Define syllabus scope and timing.
          </p>
        </div>
        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
          <FileText size={20} />
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Section 1: Type & Scope (The Key Requirement) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5 bg-indigo-50/30 rounded-2xl border border-indigo-100/50">
          {/* Exam Type */}
          <div>
            <label className="block text-xs font-bold text-indigo-900 uppercase mb-2">
              Exam Category
            </label>
            <div className="grid grid-cols-3 gap-2">
              {["Monthly Test", "Mid Term", "Annual"].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({ ...formData, examType: type })}
                  className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all ${
                    formData.examType === type
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                      : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Syllabus Scope */}
          <div>
            <label className="block text-xs font-bold text-indigo-900 uppercase mb-2">
              Syllabus Scope
            </label>
            <div className="grid grid-cols-3 gap-2">
              {["Chapter", "Half Book", "Full Book"].map((scope) => (
                <button
                  key={scope}
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, syllabusScope: scope })
                  }
                  className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all ${
                    formData.syllabusScope === scope
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                      : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300"
                  }`}
                >
                  {scope}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Section 2: Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Dynamic Chapter Input */}
          {formData.syllabusScope === "Chapter" && (
            <div className="md:col-span-2 animate-in fade-in slide-in-from-top-2">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">
                Specific Chapter(s)
              </label>
              <input
                type="text"
                name="chapterNumber"
                placeholder="e.g. Chapter 4 & 5"
                required
                value={formData.chapterNumber}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border-2 border-indigo-100 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm font-bold text-indigo-900 placeholder:font-normal placeholder:text-slate-400"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">
              Subject
            </label>
            <div className="relative">
              <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <select
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 text-sm font-medium appearance-none"
              >
                <option value="">Select Subject</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Physics">Physics</option>
                <option value="English">English</option>
                <option value="Computer">Computer Science</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">
              Class
            </label>
            <select
              name="class"
              required
              value={formData.class}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 text-sm font-medium"
            >
              <option value="">Select Class</option>
              <option value="10-A">10 - A</option>
              <option value="10-B">10 - B</option>
              <option value="9-A">9 - A</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">
              Exam Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="date"
                name="date"
                required
                value={formData.date}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 text-sm font-medium text-slate-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">
              Total Marks
            </label>
            <div className="relative">
              <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="number"
                name="totalMarks"
                placeholder="100"
                required
                value={formData.totalMarks}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 text-sm font-medium"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="px-6 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-white transition-all"
        >
          Cancel
        </button>
        <Button
          type="submit"
          isLoading={isLoading}
          className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-slate-200 transition-all flex items-center gap-2"
        >
          <Save size={18} /> Generate
        </Button>
      </div>
    </form>
  );
};

export default ExamForm;
