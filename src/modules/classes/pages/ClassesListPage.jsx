import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Users, BookOpen, Trash2, Edit, ArrowRight } from "lucide-react";
import Button from "../../../components/ui/Button";
import { useClasses } from "../../../store/ClassContext";
import ConfirmDialog from "../../../components/common/ConfirmDialog";
import SearchBar from "../../../components/common/SearchBar"; 

const ClassesListPage = () => {
  const { classes, deleteClass } = useClasses();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  // Dialog State
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Handlers
  const openDeleteModal = (id) => {
    setDeleteId(id); 
    setIsDialogOpen(true); 
  };

  const handleConfirmDelete = () => {
    if (deleteId) {
      deleteClass(deleteId);
      setDeleteId(null);
    }
  };

  const filteredClasses = classes.filter(
    (cls) =>
      cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cls.teacher.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-200 pb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Classes & Sections</h1>
          <p className="text-sm text-gray-500">Manage all class sections and assigned teachers</p>
        </div>

        <div className="flex gap-3 w-full md:w-auto items-center">
          
          <div className="w-full md:w-64">
            <SearchBar 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search class..."
            />
          </div>

          <Link to="/classes/add">
            <Button variant="primary" className="whitespace-nowrap h-[46px]">
              <Plus className="w-4 h-4 mr-2" /> Add Class
            </Button>
          </Link>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClasses.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-400 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            No classes found matching "{searchTerm}"
          </div>
        ) : (
          filteredClasses.map((cls) => (
            <div
              key={cls.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="bg-slate-800 p-4 text-white flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold">{cls.name}</h3>
                  <span className="inline-block bg-blue-500 text-xs px-2 py-1 rounded mt-1 font-medium">
                    Section {cls.section}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block uppercase tracking-wider">
                    Room
                  </span>
                  <span className="font-mono font-bold text-lg">{cls.room}</span>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-gray-600 font-medium">
                    <Users className="w-4 h-4 mr-2 text-blue-600" />
                    <span>{cls.students} Students</span>
                  </div>
                  <Link
                    to={`/classes/${cls.id}`}
                    className="group flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-full"
                  >
                    View Details
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>

                <div className="flex items-center text-sm text-gray-600 border-t border-gray-100 pt-3">
                  <BookOpen className="w-4 h-4 mr-2 text-purple-600" />
                  <span className="truncate">
                    Teacher:{" "}
                    <span className="font-medium text-gray-900">
                      {cls.teacher}
                    </span>
                  </span>
                </div>

                <div className="flex justify-end space-x-2 pt-2 border-t border-gray-100 mt-2">
                  <button
                    onClick={() => navigate(`/classes/${cls.id}/edit`)}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                    title="Edit Class"
                  >
                    <Edit className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => openDeleteModal(cls.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                    title="Delete Class"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Dialog */}
      <ConfirmDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Class Section"
        message="Are you sure you want to delete this class? This action cannot be undone."
        confirmText="Yes, Delete"
        isDanger={true}
      />
    </div>
  );
};

export default ClassesListPage;