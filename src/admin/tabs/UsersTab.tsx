import { useSharedLanguage } from '../../shared/LanguageContext';
import React, { useMemo, useState } from 'react';
import { AdminUserRow, NotifyFn } from '../types';
import { Search, Plus, Edit3, Check, KeyRound, Lock, Unlock, Trash2 } from 'lucide-react';

interface UsersTabProps {
  users: AdminUserRow[];
  setUsers: React.Dispatch<React.SetStateAction<AdminUserRow[]>>;
  isAr: boolean;
  notify: NotifyFn;
}

export const UsersTab: React.FC<UsersTabProps> = ({ users, setUsers, isAr, notify }) => {
  const { t } = useSharedLanguage();
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [showAddUser, setShowAddUser] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<AdminUserRow['role']>('student');
  const [newUserDept, setNewUserDept] = useState('Computer Science');

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return users.filter((u) => {
      if (roleFilter !== 'ALL' && u.role !== roleFilter) return false;
      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.department.toLowerCase().includes(q)
      );
    });
  }, [users, userSearch, roleFilter]);

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) return;
    const created: AdminUserRow = {
      id: 'usr-' + Date.now(),
      name: newUserName.trim(),
      email: newUserEmail.trim(),
      role: newUserRole,
      department: newUserDept.trim() || 'General',
      status: 'active',
    };
    setUsers((prev) => [created, ...prev]);
    setShowAddUser(false);
    setNewUserName('');
    setNewUserEmail('');
    notify(`Created ${created.name}`, `Created user ${created.name} (${created.role})`);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-1 flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
              placeholder={t('ui.admin_tabs_UsersTab.search_name_email_or_department')}
              className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-slate-400"
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700"
          >
            <option value="ALL">{t('ui.admin_tabs_UsersTab.all_roles')}</option>
            <option value="student">Student</option>
            <option value="ta">TA</option>
            <option value="professor">Professor</option>
            <option value="it_admin">IT Admin</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => setShowAddUser((v) => !v)}
          className="h-9 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t('ui.admin_tabs_UsersTab.create_user')}</span>
        </button>
      </div>

      {showAddUser && (
        <form
          onSubmit={handleAddUser}
          className="bg-white border border-slate-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs"
        >
          <input
            type="text"
            required
            value={newUserName}
            onChange={(e) => setNewUserName(e.target.value)}
            placeholder="Full name"
            className="h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl"
          />
          <input
            type="email"
            required
            value={newUserEmail}
            onChange={(e) => setNewUserEmail(e.target.value)}
            placeholder="user@univ.edu.eg"
            className="h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl"
          />
          <select
            value={newUserRole}
            onChange={(e) => setNewUserRole(e.target.value as AdminUserRow['role'])}
            className="h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
          >
            <option value="student">Student</option>
            <option value="ta">TA</option>
            <option value="professor">Professor</option>
            <option value="it_admin">IT Admin</option>
          </select>
          <input
            type="text"
            value={newUserDept}
            onChange={(e) => setNewUserDept(e.target.value)}
            placeholder="Department"
            className="h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl"
          />
          <button
            type="submit"
            className="h-9 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold cursor-pointer"
          >
            Save User
          </button>
        </form>
      )}

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs divide-y divide-slate-100">
        {filteredUsers.map((u) => {
          const isEditing = editingUserId === u.id;
          return (
            <div
              key={u.id}
              className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-slate-50/70"
            >
              <div className="min-w-0 flex-1 space-y-1">
                {isEditing ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <input
                      type="text"
                      value={u.name}
                      onChange={(e) =>
                        setUsers((prev) => prev.map((r) => (r.id === u.id ? { ...r, name: e.target.value } : r)))
                      }
                      className="h-8 px-2.5 border border-slate-300 rounded-lg font-bold"
                    />
                    <input
                      type="email"
                      value={u.email}
                      onChange={(e) =>
                        setUsers((prev) => prev.map((r) => (r.id === u.id ? { ...r, email: e.target.value } : r)))
                      }
                      className="h-8 px-2.5 border border-slate-300 rounded-lg"
                    />
                    <input
                      type="text"
                      value={u.department}
                      onChange={(e) =>
                        setUsers((prev) =>
                          prev.map((r) => (r.id === u.id ? { ...r, department: e.target.value } : r))
                        )
                      }
                      className="h-8 px-2.5 border border-slate-300 rounded-lg"
                    />
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-slate-900">{u.name}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          u.status === 'active'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        {u.status === 'active' ? 'Active' : 'Suspended'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {u.email} • {u.department}
                    </p>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <select
                  value={u.role}
                  onChange={(e) => {
                    const nextRole = e.target.value as AdminUserRow['role'];
                    setUsers((prev) => prev.map((r) => (r.id === u.id ? { ...r, role: nextRole } : r)));
                    notify(`Updated ${u.name} to ${nextRole}`, `Changed ${u.name} role to ${nextRole}`);
                  }}
                  className="h-8 px-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                >
                  <option value="student">Student</option>
                  <option value="ta">TA</option>
                  <option value="professor">Professor</option>
                  <option value="it_admin">IT Admin</option>
                </select>

                <button
                  type="button"
                  onClick={() => {
                    if (isEditing) {
                      setEditingUserId(null);
                      notify(`Saved ${u.name}`, `Edited profile for ${u.name}`);
                    } else {
                      setEditingUserId(u.id);
                    }
                  }}
                  className="h-8 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 inline-flex items-center gap-1 cursor-pointer"
                >
                  {isEditing ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Edit3 className="w-3.5 h-3.5" />}
                  <span>{isEditing ? 'Save' : 'Edit'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => notify(`Password reset sent to ${u.email}`, `Reset password for ${u.email}`)}
                  className="h-8 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 inline-flex items-center gap-1 cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Reset PW</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const nextStatus = u.status === 'active' ? 'suspended' : 'active';
                    setUsers((prev) => prev.map((r) => (r.id === u.id ? { ...r, status: nextStatus } : r)));
                    notify(`${u.name}: ${nextStatus}`, `${nextStatus} ${u.name}`);
                  }}
                  className="h-8 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 inline-flex items-center gap-1 cursor-pointer"
                >
                  {u.status === 'active' ? (
                    <Lock className="w-3.5 h-3.5 text-amber-600" />
                  ) : (
                    <Unlock className="w-3.5 h-3.5 text-emerald-600" />
                  )}
                  <span>{u.status === 'active' ? 'Suspend' : 'Activate'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setUsers((prev) => prev.filter((r) => r.id !== u.id));
                    notify(`Deleted ${u.name}`, `Deleted user ${u.name}`);
                  }}
                  className="h-8 w-8 rounded-lg border border-slate-200 bg-white hover:bg-rose-50 text-slate-400 hover:text-rose-600 inline-flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

