import React, { useRef } from 'react';
import { Download, Printer, Award } from 'lucide-react';
import { generatePDF } from '../../../../utils/pdfGenerator';
import Badge from '../../../../components/ui/Badge'; 

const ReportCardView = ({ student, results }) => {
  const cardRef = useRef();

  const handleDownload = () => {
    const columns = ["Subject", "Total Marks", "Obtained", "Grade"];
    const data = results.subjects.map(sub => [sub.name, sub.total, sub.obtained, sub.grade]);
    generatePDF(`${student.name} - Report Card`, columns, data, `Report_${student.roll}.pdf`);
  };

  const handlePrint = () => {
    window.print();
  };

  const totalMarks = results.subjects.reduce((sum, sub) => sum + sub.total, 0);
  const obtainedMarks = results.subjects.reduce((sum, sub) => sum + sub.obtained, 0);
  const percentage = Math.round((obtainedMarks / totalMarks) * 100);
  const finalGrade = percentage >= 90 ? 'A+' : percentage >= 80 ? 'A' : percentage >= 60 ? 'B' : 'F';

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* Actions */}
      <div className="flex justify-end gap-3 print:hidden">
        <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 font-bold hover:bg-slate-50 transition-colors">
          <Printer size={16} /> Print
        </button>
        <button onClick={handleDownload} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
          <Download size={16} /> Download PDF
        </button>
      </div>

      {/* REPORT CARD */}
      <div ref={cardRef} className="bg-white p-10 border border-slate-200 shadow-xl print:shadow-none print:border-none print:p-0 relative overflow-hidden">
        
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <Award size={400} />
        </div>

        <div className="text-center border-b-2 border-slate-800 pb-6 mb-8">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">S</div>
          </div>
          <h1 className="text-3xl font-black text-slate-900 uppercase tracking-widest">Springfield High School</h1>
          <p className="text-slate-500 font-medium mt-1">Excellence in Education Since 1990</p>
          <p className="text-sm text-slate-400">123 Education Lane, Knowledge City</p>
        </div>

        <div className="text-center mb-8">
          <span className="bg-slate-900 text-white px-6 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">
            Annual Examination 2024
          </span>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-8 text-sm">
          <div className="space-y-2">
            <div className="flex justify-between border-b border-slate-100 pb-1">
              <span className="text-slate-500">Student Name</span>
              <span className="font-bold text-slate-900 uppercase">{student.name}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1">
              <span className="text-slate-500">Father's Name</span>
              <span className="font-bold text-slate-900 uppercase">{student.parentName}</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between border-b border-slate-100 pb-1">
              <span className="text-slate-500">Roll Number</span>
              <span className="font-bold text-slate-900">{student.roll}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1">
              <span className="text-slate-500">Class & Section</span>
              <span className="font-bold text-slate-900">{student.class}</span>
            </div>
          </div>
        </div>

        {/* Table using Badge */}
        <table className="w-full text-left border-collapse mb-8">
          <thead>
            <tr className="bg-slate-50 border-y-2 border-slate-200 text-xs uppercase font-bold text-slate-600">
              <th className="py-3 px-4">Subject</th>
              <th className="py-3 px-4 text-center">Total Marks</th>
              <th className="py-3 px-4 text-center">Obtained</th>
              <th className="py-3 px-4 text-center">Grade</th>
              <th className="py-3 px-4 text-right">Remarks</th>
            </tr>
          </thead>
          <tbody className="text-sm font-medium text-slate-700">
            {results.subjects.map((sub, index) => (
              <tr key={index} className="border-b border-slate-100">
                <td className="py-3 px-4 font-bold">{sub.name}</td>
                <td className="py-3 px-4 text-center">{sub.total}</td>
                <td className="py-3 px-4 text-center">{sub.obtained}</td>
                <td className="py-3 px-4 text-center font-bold text-indigo-600">{sub.grade}</td>
                <td className="py-3 px-4 text-right">
                  {/* Using Badge here */}
                  <Badge variant={sub.grade === 'F' ? 'danger' : 'success'}>
                    {sub.grade === 'F' ? 'Fail' : 'Pass'}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-slate-900 text-white">
            <tr>
              <td className="py-3 px-4 font-bold uppercase">Grand Total</td>
              <td className="py-3 px-4 text-center font-bold">{totalMarks}</td>
              <td className="py-3 px-4 text-center font-bold">{obtainedMarks}</td>
              <td className="py-3 px-4 text-center font-bold text-emerald-400">{finalGrade}</td>
              <td className="py-3 px-4 text-right font-bold">{percentage}%</td>
            </tr>
          </tfoot>
        </table>

        <div className="flex justify-between items-end mt-16 pt-8">
          <div className="text-center w-40">
            <div className="border-b border-slate-400 h-10 mb-2"></div>
            <p className="text-xs font-bold text-slate-500 uppercase">Class Teacher</p>
          </div>
          <div className="text-center">
            <div className="h-16 w-16 border-2 border-dashed border-slate-300 rounded-full flex items-center justify-center text-xs text-slate-400 mb-2">
              School Seal
            </div>
          </div>
          <div className="text-center w-40">
            <div className="border-b border-slate-400 h-10 mb-2"></div>
            <p className="text-xs font-bold text-slate-500 uppercase">Principal</p>
          </div>
        </div>

        <div className="text-center mt-8 text-[10px] text-slate-400">
          This report card is computer generated. Errors and omissions excepted.
        </div>

      </div>
    </div>
  );
};

export default ReportCardView;