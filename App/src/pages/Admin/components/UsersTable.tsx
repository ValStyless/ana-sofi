import React from "react";
import { User } from "../../../types/admin";

interface UsersTableProps {
  users: User[]; totalUsers: number | null; visibleCount: number; loadingMore: boolean; visibleRowIds: string[];
  containerRef: React.RefObject<HTMLDivElement>;
  q: string; setQ: (val: string) => void;
  onlyAdmin: boolean; setOnlyAdmin: (val: boolean) => void;
  editingUserId: string | null; setEditingUserId: (val: string | null) => void;
  editForm: Partial<User> | null; setEditForm: any; saveUserEdit: (id: string) => void;
  setDeletingUserId: (val: string) => void; setShowDeleteModal: (val: boolean) => void;
}

export default function UsersTable(props: UsersTableProps) {
  const { users, totalUsers, visibleCount, loadingMore, visibleRowIds, containerRef, q, setQ, onlyAdmin, setOnlyAdmin, editingUserId, setEditingUserId, editForm, setEditForm, saveUserEdit, setDeletingUserId, setShowDeleteModal } = props;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-[#203565]/10 overflow-hidden">
      <div className="p-6 md:p-8 border-b border-[#F4F0E8] flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#F4F0E8]/30">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <h2 className="font-lato uppercase tracking-wider text-[#0D1E3B] flex items-center gap-2">
            <svg className="w-5 h-5 text-[#C5A28C]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            Base de Datos de Ciudadanos
          </h2>
          <div className="flex items-center gap-2">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar..." className="px-3 py-2 rounded-xl border border-[#203565]/20 text-sm focus:outline-none focus:border-[#C5A28C]" />
            <label className="flex items-center gap-2 text-sm font-lato text-[#203565]">
              <input type="checkbox" checked={onlyAdmin} onChange={(e) => setOnlyAdmin(e.target.checked)} className="rounded" /> Solo Admin
            </label>
          </div>
        </div>
        <span className="text-[10px] uppercase font-lato tracking-widest text-[#203565]/50 border border-[#203565]/20 px-3 py-1 rounded-full bg-white">
          {users.length}/{totalUsers ?? users.length} Registros
        </span>
      </div>
      
      <div ref={containerRef} className="overflow-x-auto max-h-[60vh] overflow-y-auto no-scrollbar">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-[#0D1E3B] text-white text-[10px] uppercase tracking-widest">
              <th className="p-4 font-lato border-r border-white/10">ID / Nombre</th>
              <th className="p-4 font-lato border-r border-white/10">Correo Electrónico</th>
              <th className="p-4 font-lato border-r border-white/10 text-center">Rango</th>
              <th className="p-4 font-lato text-right">Fecha de Ingreso</th>
            </tr>
          </thead>
          <tbody className="text-xs text-[#0D1E3B]">
            {users.slice(0, visibleCount).map((user, index) => (
              <tr key={user.id} className={`border-b border-[#F4F0E8] hover:bg-[#F4F0E8]/50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#F4F0E8]/10'} ${visibleRowIds.includes(user.id) ? 'opacity-100' : 'opacity-0'}`}>
                <td className="p-4 border-r border-[#F4F0E8]">
                  {editingUserId === user.id ? (
                    <input value={editForm?.username ?? ''} onChange={(e) => setEditForm((f: any) => ({ ...(f || {}), username: e.target.value }))} className="w-full px-3 py-2 rounded-lg border focus:outline-none focus:border-[#C5A28C]" />
                  ) : (
                    <><div className="font-black uppercase">{user.username}</div><div className="text-[9px] text-[#203565]/40 tracking-wider mt-1">{user.id}</div></>
                  )}
                </td>
                <td className="p-4 font-lato text-[#203565] border-r border-[#F4F0E8]">
                  {editingUserId === user.id ? (
                    <input value={editForm?.email ?? ''} onChange={(e) => setEditForm((f: any) => ({ ...(f || {}), email: e.target.value }))} className="w-full px-3 py-2 rounded-lg border focus:outline-none focus:border-[#C5A28C]" />
                  ) : (
                    user.email
                  )}
                </td>
                <td className="p-4 border-r border-[#F4F0E8] text-center">
                  {editingUserId === user.id ? (
                    <select value={editForm?.role ?? user.role} onChange={(e) => setEditForm((f: any) => ({ ...(f || {}), role: e.target.value }))} className="px-3 py-2 rounded-lg border text-sm focus:outline-none focus:border-[#C5A28C]">
                      <option value="user">user</option>
                      <option value="admin">admin</option>
                    </select>
                  ) : (
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${user.role === 'admin' ? 'bg-[#C5A28C] text-[#0D1E3B]' : 'bg-[#F4F0E8] text-[#203565]'}`}>
                      {user.role}
                    </span>
                  )}
                </td>
                <td className="p-4 text-right font-lato text-[#203565]/70 flex items-center justify-end gap-3">
                  <div className="mr-4 text-xs">{new Date(user.createdAt).toLocaleDateString('es-MX', { year: 'numeric', month: 'short', day: 'numeric' })}</div>
                  {editingUserId === user.id ? (
                    <>
                      <button onClick={() => saveUserEdit(user.id)} className="px-3 py-1 bg-[#C5A28C] text-[#0D1E3B] rounded-md text-xs font-black">Guardar</button>
                      <button onClick={() => { setEditingUserId(null); setEditForm(null); }} className="px-3 py-1 bg-[#F4F0E8] rounded-md text-xs">Cancelar</button>
                    </>
                  ) : (
                    <>
                      <button title="Editar" onClick={() => { setEditingUserId(user.id); setEditForm({ username: user.username, email: user.email, role: user.role }); }} className="p-2 rounded-md hover:bg-[#F4F0E8]/60">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#203565]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 11l6-6 3 3-6 6H9v-3z" /></svg>
                      </button>
                      <button title="Eliminar" onClick={() => { setDeletingUserId(user.id); setShowDeleteModal(true); }} className="p-2 rounded-md hover:bg-red-50">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M10 3h4a1 1 0 011 1v1H9V4a1 1 0 011-1z" /></svg>
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {loadingMore && (
              <tr><td colSpan={4} className="p-4 text-center text-xs text-[#203565]/60 font-lato">Cargando más registros...</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}