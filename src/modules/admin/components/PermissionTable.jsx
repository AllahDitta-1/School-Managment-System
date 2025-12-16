import React, { useState, useEffect } from "react";
import {
  Shield,
  Save,
  RotateCcw,
  Search,
  Check,
  Users,
  GraduationCap,
  CreditCard,
  BookOpen,
  Settings,
  Lock,
  AlertCircle,
  Eye,
  Plus,
  Edit3,
  Trash2,
} from "lucide-react";
import Button from "../../../components/ui/Button";

// --- API BRIDGE (Connect to PHP later) ---
const permissionApi = {
  // Simulate fetching permissions for a specific role
  fetch: (role) =>
    new Promise((resolve) =>
      setTimeout(() => {
        // This structure mirrors a typical SQL Permission Table
        resolve({
          students: {
            view: true,
            create: role === "admin",
            edit: role === "admin",
            delete: false,
          },
          teachers: { view: true, create: false, edit: false, delete: false },
          fees: {
            view: role === "accountant",
            create: role === "accountant",
            edit: role === "accountant",
            delete: false,
          },
          classes: { view: true, create: false, edit: false, delete: false },
          exams: {
            view: true,
            create: role === "teacher",
            edit: role === "teacher",
            delete: false,
          },
          settings: { view: false, create: false, edit: false, delete: false },
        });
      }, 600)
    ),

  // Simulate Saving
  save: (role, data) =>
    new Promise((resolve) =>
      setTimeout(() => resolve({ success: true }), 1000)
    ),
};

const PermissionTable = () => {
  const [selectedRole, setSelectedRole] = useState("teacher"); // 'teacher' | 'accountant' | 'librarian'
  const [permissions, setPermissions] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Roles Definition
  const roles = [
    { id: "teacher", label: "Teacher", count: 42 },
    { id: "accountant", label: "Accountant", count: 3 },
    { id: "librarian", label: "Librarian", count: 2 },
    { id: "parent", label: "Parent Portal", count: 850 },
  ];

  // Modules Definition (The rows of the table)
  const modules = [
    {
      id: "students",
      label: "Student Management",
      icon: Users,
      category: "Academic",
    },
    {
      id: "teachers",
      label: "Teacher Directory",
      icon: GraduationCap,
      category: "Academic",
    },
    {
      id: "classes",
      label: "Classes & Sections",
      icon: BookOpen,
      category: "Academic",
    },
    { id: "exams", label: "Examinations", icon: Edit3, category: "Academic" },
    {
      id: "fees",
      label: "Fee Collection",
      icon: CreditCard,
      category: "Financial",
    },
    {
      id: "settings",
      label: "System Settings",
      icon: Settings,
      category: "System",
    },
  ];

  // Load Data on Role Change
  useEffect(() => {
    setLoading(true);
    permissionApi.fetch(selectedRole).then((data) => {
      setPermissions(data);
      setLoading(false);
      setIsDirty(false);
    });
  }, [selectedRole]);

  // Handle Toggle
  const handleToggle = (moduleId, action) => {
    setPermissions((prev) => {
      const modulePerms = prev[moduleId] || {
        view: false,
        create: false,
        edit: false,
        delete: false,
      };
      return {
        ...prev,
        [moduleId]: { ...modulePerms, [action]: !modulePerms[action] },
      };
    });
    setIsDirty(true);
  };

  // Handle Save
  const handleSave = async () => {
    setSaving(true);
    await permissionApi.save(selectedRole, permissions);
    setSaving(false);
    setIsDirty(false);
    // You could add a toast notification here
  };

  // Filter Modules
  const filteredModules = modules.filter((m) =>
    m.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      {/* --- HEADER & ROLE SELECTOR --- */}
      <div className="p-6 border-b border-slate-200 bg-slate-50/50">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Shield className="w-5 h-5 text-indigo-600" />
              Access Control
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Configure what each role can see and do.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {isDirty && (
              <span className="text-xs font-bold text-amber-600 animate-in fade-in flex items-center bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
                <AlertCircle size={12} className="mr-1.5" /> Unsaved Changes
              </span>
            )}
            <Button
              onClick={handleSave}
              isLoading={saving}
              disabled={!isDirty}
              className={`
                ${
                  isDirty
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-200"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }
                transition-all duration-300
              `}
            >
              <Save size={16} className="mr-2" /> Save Changes
            </Button>
          </div>
        </div>

        {/* Role Tabs */}
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={`
                relative px-5 py-2.5 rounded-lg text-sm font-bold whitespace-nowrap transition-all duration-200
                ${
                  selectedRole === role.id
                    ? "bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200 z-10"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-700"
                }
              `}
            >
              {role.label}
              <span
                className={`ml-2 text-xs py-0.5 px-1.5 rounded-md ${
                  selectedRole === role.id
                    ? "bg-indigo-50 text-indigo-600"
                    : "bg-slate-200 text-slate-500"
                }`}
              >
                {role.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* --- TOOLBAR --- */}
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-20">
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search modules..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-indigo-500/20 text-slate-700 placeholder:text-slate-400"
          />
        </div>
        <div className="flex gap-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span className="w-16 text-center">View</span>
          <span className="w-16 text-center">Create</span>
          <span className="w-16 text-center">Edit</span>
          <span className="w-16 text-center">Delete</span>
        </div>
      </div>

      {/* --- TABLE CONTENT --- */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="p-12 text-center text-slate-400">
            Loading permissions...
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {filteredModules.map((module) => {
              const perms = permissions[module.id] || {
                view: false,
                create: false,
                edit: false,
                delete: false,
              };
              const Icon = module.icon;

              return (
                <div
                  key={module.id}
                  className="px-6 py-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors group"
                >
                  {/* Row Label */}
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-slate-100 text-slate-500 rounded-lg group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800">
                        {module.label}
                      </h4>
                      <span className="text-xs text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">
                        {module.category}
                      </span>
                    </div>
                  </div>

                  {/* Toggles */}
                  <div className="flex gap-4">
                    <Toggle
                      checked={perms.view}
                      onChange={() => handleToggle(module.id, "view")}
                      color="blue"
                    />
                    <Toggle
                      checked={perms.create}
                      onChange={() => handleToggle(module.id, "create")}
                      color="emerald"
                    />
                    <Toggle
                      checked={perms.edit}
                      onChange={() => handleToggle(module.id, "edit")}
                      color="amber"
                    />
                    <Toggle
                      checked={perms.delete}
                      onChange={() => handleToggle(module.id, "delete")}
                      color="rose"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* --- FOOTER HINT --- */}
      <div className="bg-slate-50 p-4 border-t border-slate-200 text-center">
        <p className="text-xs text-slate-400">
          <Lock size={12} className="inline mr-1" />
          'Admin' role has full access by default and cannot be modified here.
        </p>
      </div>
    </div>
  );
};

// --- CUSTOM TOGGLE COMPONENT (Visionary Style) ---
const Toggle = ({ checked, onChange, color = "indigo" }) => {
  // Color mapping for active states
  const colors = {
    blue: "bg-blue-500",
    emerald: "bg-emerald-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
    indigo: "bg-indigo-500",
  };

  const activeColor = colors[color] || colors.indigo;

  return (
    <div className="w-16 flex justify-center">
      <button
        onClick={onChange}
        className={`
          relative w-11 h-6 rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-100
          ${checked ? activeColor : "bg-slate-200"}
        `}
      >
        <span
          className={`
            absolute top-1 left-1 bg-white w-4 h-4 rounded-full shadow-sm transition-transform duration-300 ease-in-out flex items-center justify-center
            ${checked ? "translate-x-5" : "translate-x-0"}
          `}
        >
          {/* Micro Icon inside toggle */}
          {checked && (
            <Check
              size={10}
              className={`text-${color}-600 font-bold`}
              strokeWidth={4}
            />
          )}
        </span>
      </button>
    </div>
  );
};

export default PermissionTable;
