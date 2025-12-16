import React, { useState } from "react";
import PermissionTable from "../components/PermissionTable";
import RoleForm from "../components/RoleForm"; // <-- Import
import { Plus } from "lucide-react";
import Button from "../../../components/ui/Button";

const RolesListPage = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="max-w-6xl mx-auto pb-10">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Roles & Permissions
          </h1>
          <p className="text-slate-500 text-sm">
            Manage access levels for the system.
          </p>
        </div>
        <Button onClick={() => setIsFormOpen(true)}>
          <Plus size={18} className="mr-2" /> New Role
        </Button>
      </div>

      {/* The Matrix Table */}
      <PermissionTable />

      {/* The Pro Modal */}
      <RoleForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSuccess={() => {
          // Reload your permissions table here if needed
          alert("Role Created!");
        }}
      />
    </div>
  );
};

export default RolesListPage;
