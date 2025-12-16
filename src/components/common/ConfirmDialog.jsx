import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

/**
 * A reusable Confirmation Dialog component.
 * 
 * @param {boolean} isOpen - Controls visibility
 * @param {function} onClose - Function to close the dialog (cancel)
 * @param {function} onConfirm - Function to run when "Confirm" is clicked
 * @param {string} title - The dialog title (default: "Confirm Action")
 * @param {string} message - The warning message
 * @param {string} confirmText - Button text (default: "Confirm")
 * @param {boolean} isDanger - If true, buttons will be red (for deletes)
 */
const ConfirmDialog = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = "Confirm Action", 
  message = "Are you sure you want to proceed?", 
  confirmText = "Confirm",
  isDanger = false
}) => {
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
      
      {/* Dialog Box */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all scale-100 animate-in zoom-in-95 duration-200 border border-slate-100">
        
        {/* Header */}
        <div className="flex justify-between items-start p-6 pb-0">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-full ${isDanger ? 'bg-red-50 text-red-600' : 'bg-indigo-50 text-indigo-600'}`}>
              <AlertTriangle size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">{title}</h3>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 pt-3">
          <p className="text-slate-500 text-sm leading-relaxed ml-[3.25rem]">
            {message}
          </p>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-800 transition shadow-sm"
          >
            Cancel
          </button>
          
          <button 
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md transition transform active:scale-95
              ${isDanger 
                ? 'bg-red-600 hover:bg-red-700 shadow-red-200' 
                : 'bg-red-600 hover:bg-red-700 shadow-indigo-200'
              }
            `}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;