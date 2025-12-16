import React, { useState } from 'react';
import { 
  Save, UploadCloud, X, Calendar, 
  BookOpen, AlertCircle, CheckCircle2 
} from 'lucide-react';
import Button from '../../../../components/ui/Button';
import Input from '../../../../components/ui/Input';
import Select from '../../../../components/ui/Select';

const HomeworkForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    dueDate: '',
    description: '',
    priority: 'Normal',
    classes: [] // Multi-select array
  });

  const [selectedClasses, setSelectedClasses] = useState([]);

  // Mock Class List
  const availableClasses = [
    { id: '10A', label: 'Class 10 - Section A' },
    { id: '10B', label: 'Class 10 - Section B' },
    { id: '9A', label: 'Class 9 - Section A' },
  ];

  const handleClassToggle = (classId) => {
    setSelectedClasses(prev => 
      prev.includes(classId) 
        ? prev.filter(c => c !== classId) 
        : [...prev, classId]
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...formData, classes: selectedClasses });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      
      {/* Header */}
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Create Assignment</h2>
          <p className="text-sm text-slate-500">Assign tasks to your students.</p>
        </div>
        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
          <BookOpen size={20} />
        </div>
      </div>

      <div className="p-8 space-y-8">
        
        {/* Section 1: Task Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <Input 
              label="Assignment Title" 
              name="title" 
              placeholder="e.g. Algebra Chapter 4 Exercises" 
              value={formData.title} 
              onChange={handleChange} 
              required 
            />
          </div>

          <Select 
            label="Subject" 
            name="subject" 
            value={formData.subject} 
            onChange={handleChange} 
            required
            options={[
              { value: 'Mathematics', label: 'Mathematics' },
              { value: 'Physics', label: 'Physics' },
              { value: 'English', label: 'English' },
              { value: 'Computer Science', label: 'Computer Science' },
            ]}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                type="date" 
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                required
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Target Audience (Multi-Select) */}
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-3">Assign To Classes</label>
          <div className="flex flex-wrap gap-3">
            {availableClasses.map((cls) => {
              const isSelected = selectedClasses.includes(cls.id);
              return (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => handleClassToggle(cls.id)}
                  className={`
                    px-4 py-2 rounded-lg text-sm font-semibold border transition-all flex items-center gap-2
                    ${isSelected 
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' 
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'}
                  `}
                >
                  {isSelected && <CheckCircle2 size={14} />}
                  {cls.label}
                </button>
              );
            })}
          </div>
          {selectedClasses.length === 0 && (
            <p className="text-xs text-rose-500 mt-2 flex items-center gap-1">
              <AlertCircle size={12} /> Please select at least one class.
            </p>
          )}
        </div>

        {/* Section 3: Description & Attachments */}
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Instructions</label>
          <textarea 
            name="description"
            rows="4"
            className="w-full p-4 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
            placeholder="Write detailed instructions here..."
            value={formData.description}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer group">
           <div className="p-3 bg-indigo-50 text-indigo-600 rounded-full mb-3 group-hover:scale-110 transition-transform">
             <UploadCloud size={24} />
           </div>
           <p className="text-sm font-bold text-slate-700">Click to upload resources</p>
           <p className="text-xs text-slate-400 mt-1">PDF, JPG, or PNG (Max 5MB)</p>
        </div>

      </div>

      {/* Footer Actions */}
      <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={() => window.history.back()}>
          Cancel
        </Button>
        <Button 
          type="submit" 
          isLoading={isLoading} 
          disabled={selectedClasses.length === 0}
          className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200"
        >
          <Save size={18} className="mr-2" /> Publish Assignment
        </Button>
      </div>

    </form>
  );
};

export default HomeworkForm;