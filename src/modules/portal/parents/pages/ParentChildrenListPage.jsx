import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, ChevronRight, MoreHorizontal, 
  Calendar, CreditCard, GraduationCap, Clock, 
  MessageSquare, X, Send, CheckCircle2 
} from 'lucide-react';

// Import Contexts
import { useAuth } from '../../../../store/AuthContext';
import { useStudents } from '../../../../store/StudentContext';

const ParentChildrenListPage = () => {
  const { user } = useAuth();
  const { students } = useStudents();
  const navigate = useNavigate();
  
  // Modal State
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [messageSent, setMessageSent] = useState(false);

  // --- GET MY CHILDREN ---
  const myChildren = useMemo(() => {
    return students ? students.slice(0, 2) : [];
  }, [students]);

  // --- HANDLER ---
  const handleSendMessage = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setMessageSent(true);
      setTimeout(() => {
        setIsContactOpen(false);
        setMessageSent(false);
      }, 2000);
    }, 800);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12 animate-in fade-in duration-700 relative">
      
      {/* HEADER */}
      <div className="flex justify-between items-end border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">My Children</h1>
          <p className="text-slate-500 mt-1">Manage profiles and view academic progress.</p>
        </div>
        
        {/* CONTACT BUTTON (Opens Modal) */}
        <button 
          onClick={() => setIsContactOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-200 transition-all flex items-center gap-2"
        >
          <MessageSquare size={18} /> Contact Principal
        </button>
      </div>

      {/* CHILDREN LIST */}
      <div className="space-y-6">
        {myChildren.map((child) => (
          <div key={child.id} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all group">
            
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              
              {/* Profile Info */}
              <div className="flex items-center gap-5">
                <div className="h-20 w-20 rounded-full bg-slate-100 border-4 border-white shadow-sm flex items-center justify-center text-2xl font-bold text-slate-500 overflow-hidden">
                  {child.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{child.name}</h3>
                  <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                    <span className="bg-slate-100 px-2 py-0.5 rounded text-xs font-semibold border border-slate-200">Class {child.class}-{child.section}</span>
                    <span>Roll #{child.rollNumber}</span>
                  </div>
                </div>
              </div>

              {/* Quick Stats (Mini) */}
              <div className="flex gap-8 border-l border-slate-100 pl-8 md:pl-0 md:border-none">
                <div className="text-center">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Attendance</p>
                  <p className="text-xl font-bold text-emerald-600">94%</p>
                </div>
                <div className="text-center">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avg Grade</p>
                  <p className="text-xl font-bold text-indigo-600">A+</p>
                </div>
                <div className="text-center">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Dues</p>
                  <p className="text-xl font-bold text-slate-900">Rs 0</p>
                </div>
              </div>

              {/* Action Button */}
              <button 
                onClick={() => navigate(`/portal/parent/child/${child.id}`)}
                className="bg-slate-900 text-white p-3 rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200 flex items-center gap-2 text-sm font-bold"
              >
                View Details <ChevronRight size={16} />
              </button>

            </div>

            {/* Quick Links Bar */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-3">
               <ActionButton label="Timetable" icon={Clock} onClick={() => navigate(`/portal/parent/child/${child.id}/timetable`)} />
               <ActionButton label="Exam Results" icon={GraduationCap} onClick={() => navigate(`/portal/parent/child/${child.id}/results`)} />
               <ActionButton label="Fee History" icon={CreditCard} onClick={() => navigate(`/portal/parent/child/${child.id}/fees`)} />
               <ActionButton label="Attendance" icon={Calendar} onClick={() => navigate(`/portal/parent/child/${child.id}`)} />
            </div>

          </div>
        ))}
      </div>

      {/* --- CONTACT ADMIN MODAL --- */}
      {isContactOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={() => setIsContactOpen(false)}></div>
          
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md animate-in zoom-in-95 duration-200 overflow-hidden">
            
            {/* Modal Header */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <MessageSquare size={20} className="text-indigo-600" /> Contact with Principal
              </h3>
              <button onClick={() => setIsContactOpen(false)} className="p-1 rounded-full hover:bg-slate-200 text-slate-500 transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {messageSent ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900">Message Sent!</h4>
                  <p className="text-slate-500 mt-2 text-sm">We will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSendMessage} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Select Child</label>
                    <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                      {myChildren.map(child => (
                        <option key={child.id} value={child.id}>{child.name} (Class {child.class})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Subject</label>
                    <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                      <option>Fee Issue</option>
                      <option>Leave Application</option>
                      <option>Academic Inquiry</option>
                      <option>Transport Issue</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Message</label>
                    <textarea 
                      rows="4" 
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                      placeholder="Type your message here..."
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg">
                    Send Message <Send size={16} />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

const ActionButton = ({ label, icon: Icon, onClick }) => (
  <button 
    onClick={onClick}
    className="flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 text-slate-600 rounded-lg text-xs font-bold transition-colors border border-slate-100 hover:border-indigo-100"
  >
    <Icon size={14} /> {label}
  </button>
);

export default ParentChildrenListPage;