import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, Edit, Trash2, Shield, Loader2, Download } from 'lucide-react';

// Components
import Badge from '../../../components/ui/Badge';
import SearchBar from '../../../components/common/SearchBar';
import ConfirmDialog from '../../../components/common/ConfirmDialog';
import Breadcrumbs from '../../../components/common/Breadcrumbs';
import Checkbox from '../../../components/ui/Checkbox'; // <--- Import Checkbox

const UsersListPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Selection & Delete State
  const [selectedIds, setSelectedIds] = useState([]);
  const [deleteId, setDeleteId] = useState(null); // Single Delete
  const [isBulkDelete, setIsBulkDelete] = useState(false); // Bulk Delete

  // --- FETCH DATA ---
  useEffect(() => {
    setTimeout(() => {
      setUsers([
        { id: 1, name: 'Admin User', email: 'admin@school.com', role: 'admin', status: 'Active' },
        { id: 2, name: 'Sarah Teacher', email: 'sarah@school.com', role: 'teacher', status: 'Active' },
        { id: 3, name: 'John Accountant', email: 'john@school.com', role: 'accountant', status: 'Inactive' },
        { id: 4, name: 'Mike Librarian', email: 'mike@school.com', role: 'librarian', status: 'Active' },
      ]);
      setLoading(false);
    }, 600);
  }, []);

  // --- FILTERING ---
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- SELECTION HANDLERS ---
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(filteredUsers.map(u => u.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const isAllSelected = filteredUsers.length > 0 && selectedIds.length === filteredUsers.length;

  // --- DELETE HANDLER ---
  const confirmDelete = () => {
    if (isBulkDelete) {
      setUsers(users.filter(u => !selectedIds.includes(u.id)));
      setSelectedIds([]);
      setIsBulkDelete(false);
    } else if (deleteId) {
      setUsers(users.filter(u => u.id !== deleteId));
      setDeleteId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 animate-in fade-in duration-500">
      
      {/* 1. BREADCRUMBS */}
      <Breadcrumbs 
        items={[
          { label: 'Dashboard', path: '/dashboard' },
          { label: 'Admin', path: '/admin' },
          { label: 'Users', active: true }
        ]} 
      />

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">System Users</h1>
          <p className="text-slate-500 mt-1">Manage staff access levels and permissions.</p>
        </div>
        
        <div className="flex gap-3">
          {selectedIds.length > 0 ? (
            <button 
              onClick={() => setIsBulkDelete(true)}
              className="bg-rose-50 border border-rose-200 text-rose-600 px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-rose-100 transition-all animate-in fade-in"
            >
              <Trash2 size={18} /> Delete ({selectedIds.length})
            </button>
          ) : (
            <Link to="/admin/users/add">
              <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg shadow-slate-200 transform active:scale-95">
                <UserPlus size={18} /> Add User
              </button>
            </Link>
          )}
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="w-full md:w-96">
        <SearchBar 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
          placeholder="Search users..." 
        />
      </div>

      {/* TABLE */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <th className="pl-6 py-4 w-12">
                  <Checkbox checked={isAllSelected} onChange={handleSelectAll} />
                </th>
                <th className="px-6 py-4">User Details</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-slate-400">
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="animate-spin" size={20} /> Loading users...
                    </div>
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-slate-400">No users found.</td>
                </tr>
              ) : (
                filteredUsers.map(user => {
                  const isSelected = selectedIds.includes(user.id);
                  return (
                    <tr 
                      key={user.id} 
                      className={`transition-colors group ${isSelected ? 'bg-indigo-50/30' : 'hover:bg-slate-50/50'}`}
                    >
                      <td className="pl-6 py-4">
                        <Checkbox checked={isSelected} onChange={() => handleSelectRow(user.id)} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-100 to-purple-100 text-indigo-600 flex items-center justify-center font-bold text-sm border border-white shadow-sm">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{user.name}</p>
                            <p className="text-xs text-slate-500 font-medium">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Shield size={14} className="text-slate-400" />
                          <span className="text-sm font-semibold text-slate-700 capitalize">{user.role}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={user.status === 'Active' ? 'success' : 'neutral'}>
                          {user.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link to={`/admin/users/${user.id}/edit`} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                            <Edit size={18} />
                          </Link>
                          <button 
                            onClick={() => setDeleteId(user.id)}
                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CONFIRM DIALOG */}
      <ConfirmDialog 
        isOpen={!!deleteId || isBulkDelete}
        onClose={() => { setDeleteId(null); setIsBulkDelete(false); }}
        onConfirm={confirmDelete}
        title={isBulkDelete ? `Delete ${selectedIds.length} Users?` : "Delete User?"}
        message="This action cannot be undone. Access will be revoked immediately."
        confirmText="Yes, Delete"
        variant="danger"
      />

    </div>
  );
};

export default UsersListPage;