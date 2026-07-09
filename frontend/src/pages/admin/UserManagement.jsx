import React, { useState } from 'react';
import { UserCheck, Search, Shield, ShieldAlert, Sparkles, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

export default function UserManagement() {
  const [users, setUsers] = useState([
    { name: 'Prekshit Jain', email: 'prekshit.j@talentsphere.ai', role: 'Admin', dept: 'Human Resources', status: 'Active' },
    { name: 'Emily Rose', email: 'emily.r@talentsphere.ai', role: 'Recruiter', dept: 'Talent Sourcing', status: 'Active' },
    { name: 'Dan Kowalski', email: 'dan.k@talentsphere.ai', role: 'Hiring Manager', dept: 'Engineering', status: 'Active' },
    { name: 'David Mercer', email: 'david.m@talentsphere.ai', role: 'Recruiter', dept: 'Talent Sourcing', status: 'Active' },
    { name: 'Chloe Laurent', email: 'chloe.l@talentsphere.ai', role: 'Hiring Manager', dept: 'Product Design', status: 'Inactive' }
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const toggleStatus = (email) => {
    setUsers(prev => prev.map(u => {
      if (u.email === email) {
        return { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' };
      }
      return u;
    }));
  };

  const handleRoleChange = (email, newRole) => {
    setUsers(prev => prev.map(u => {
      if (u.email === email) {
        return { ...u, role: newRole };
      }
      return u;
    }));
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display flex items-center">
            <UserCheck className="h-8 w-8 text-brand-500 mr-3 shrink-0" />
            <span>User Management</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1">Configure system users, assign administrative roles, and activate/deactivate accounts.</p>
        </div>
      </div>

      {/* Search & Actions Bar */}
      <div className="flex items-center space-x-3 bg-white p-4 rounded-2xl border border-slate-105 shadow-sm">
        <div className="flex items-center relative flex-grow">
          <Search className="h-4 w-4 text-slate-405 absolute left-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-slate-205 rounded-xl text-xs outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/40 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-6">User Name</th>
                <th className="py-4 px-6">Department</th>
                <th className="py-4 px-6">System Role</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs text-slate-700">
              {filteredUsers.map((user, i) => (
                <motion.tr
                  key={user.email}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-slate-50/20"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <div className="h-9 w-9 bg-brand-50 text-brand-655 rounded-xl flex items-center justify-center font-bold font-display">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{user.name}</p>
                        <p className="text-[10px] text-slate-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-medium text-slate-500">{user.dept}</td>
                  
                  {/* Select Switcher Role */}
                  <td className="py-4 px-6">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.email, e.target.value)}
                      className="bg-slate-50 border border-slate-200 text-slate-700 font-bold py-1 px-2.5 rounded-lg text-[11px] outline-none cursor-pointer"
                    >
                      <option value="Admin">🔑 Admin</option>
                      <option value="Recruiter">💼 Recruiter</option>
                      <option value="Hiring Manager">👥 Hiring Manager</option>
                    </select>
                  </td>

                  {/* Status */}
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                      user.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-slate-100 text-slate-500 border border-slate-200'
                    }`}>
                      {user.status}
                    </span>
                  </td>

                  {/* Quick Toggle Action */}
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => toggleStatus(user.email)}
                      className={`text-[10px] font-bold py-1 px-2.5 rounded-lg transition-colors border ${
                        user.status === 'Active' 
                          ? 'text-rose-600 border-rose-200 bg-rose-50/20 hover:bg-rose-50' 
                          : 'text-emerald-600 border-emerald-200 bg-emerald-50/20 hover:bg-emerald-50'
                      }`}
                    >
                      {user.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
