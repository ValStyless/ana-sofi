import React from "react";
import { ForumThread } from "../../../../types/forum";
import { getInitials } from "../../../../utils/helpers";

interface ThreadCardProps {
  thread: ForumThread;
  currentUser: any;
  isAdmin: boolean;
  onFetchThread: (id: string) => void;
  onDeleteThread: (id: string) => void;
}

export default function ThreadCard({ thread, currentUser, isAdmin, onFetchThread, onDeleteThread }: ThreadCardProps) {
  const isThreadOwner = thread.user.id === currentUser.id;
  const canDeleteThread = isThreadOwner || isAdmin;

  return (
    <div className="bg-white p-6 rounded-2xl border border-[#203565]/5 shadow-sm hover:shadow-xl hover:border-[#C5A28C]/60 transition-all duration-300 group relative overflow-hidden flex flex-col md:flex-row gap-4">
      
      {thread.user.role === "admin" && (
        <div className="absolute top-0 right-0 bg-[#C5A28C] text-[#0D1E3B] text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-bl-xl shadow-sm">Oficial</div>
      )}

      <div className="flex-1 cursor-pointer" onClick={() => onFetchThread(thread.id)}>
        <h3 className="text-base font-black text-[#0D1E3B] group-hover:text-[#C5A28C] transition-colors leading-snug uppercase tracking-wide flex items-center gap-2">
          {thread.title}
          {thread.images && thread.images.length > 0 && (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-[#C5A28C]"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>
          )}
        </h3>
        <p className="text-xs text-[#203565]/80 mt-2 line-clamp-2 leading-relaxed">{thread.content}</p>
        
        <div className="flex justify-between items-center mt-5 border-t border-[#F4F0E8] pt-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-[#F4F0E8] text-[#0D1E3B] rounded-full flex items-center justify-center text-[8px] font-black">
              {getInitials(thread.user.username)}
            </div>
            <span className="text-[10px] uppercase font-lato text-[#203565]">
              Por: <span className={thread.user.role === "admin" ? "text-[#C5A28C] font-black" : "text-[#0D1E3B]"}>{thread.user.username}</span>
            </span>
          </div>
          <div className="flex gap-4 text-[10px] font-lato text-[#203565]/60 items-center">
            <span>{new Date(thread.createdAt).toLocaleDateString("es-MX", {day: 'numeric', month: 'short'})}</span>
            <span className="bg-[#F4F0E8] text-[#0D1E3B] px-2.5 py-0.5 rounded-full text-[9px] font-black tracking-tighter group-hover:bg-[#0D1E3B] group-hover:text-white transition-all">{thread.replyCount} COMENTARIOS</span>
          </div>
        </div>
      </div>

      {canDeleteThread && (
        <div className="flex flex-row md:flex-col justify-end gap-2 border-t md:border-t-0 md:border-l border-[#F4F0E8] pt-4 md:pt-0 md:pl-4 overflow-y-hidden max-h-full">
          <button 
            onClick={(e) => { e.stopPropagation(); onDeleteThread(thread.id); }}
            className="bg-white text-red-500 border border-red-100 hover:bg-red-50 hover:text-red-700 px-3 py-2 md:p-2 flex items-center justify-center rounded-xl shadow-sm transition-all active:scale-90"
            title="Borrar Tema Completo"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>
            <span className="md:hidden ml-2 text-xs font-lato uppercase">Borrar Tema</span>
          </button>
        </div>
      )}
    </div>
  );
}