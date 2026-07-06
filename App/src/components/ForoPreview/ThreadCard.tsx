import React from "react";
import { ThreadType } from "./types";

interface ThreadCardProps {
  thread: ThreadType;
  onClick: () => void;
}

export default function ThreadCard({ thread, onClick }: ThreadCardProps) {
  const getInitials = (name: string) => name.substring(0, 2).toUpperCase();

  return (
    <div
      onClick={onClick}
      className="bg-white border border-[#203565]/10 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-300 hover:border-[#C5A28C] hover:shadow-xl hover:-translate-y-0.5 cursor-pointer group"
    >
      <div className="flex-1">
        <span className="inline-block bg-[#203565]/5 border border-[#203565]/10 text-[#0D1E3B] text-[8px] font-black px-2.5 py-1 rounded-md uppercase tracking-widest mb-3 transition-colors group-hover:bg-[#C5A28C]/10 group-hover:text-[#C5A28C] group-hover:border-[#C5A28C]/20">
          👁️ Modo Lectura
        </span>
        <h3 className="text-base font-black uppercase tracking-wide text-[#0D1E3B] group-hover:text-[#C5A28C] transition-colors leading-snug">
          {thread.title}
        </h3>
        <p className="text-xs text-[#203565]/70 mt-1.5 line-clamp-1 leading-relaxed">
          {thread.content}
        </p>
      </div>

      <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 border-[#203565]/10 pt-4 md:pt-0 text-[10px] text-[#203565] font-lato">
        <div className="flex items-center gap-2">
          <div className="w-6 h-7 bg-[#F4F0E8] text-[#0D1E3B] rounded-full flex items-center justify-center text-[8px] font-black border border-[#203565]/5 transition-colors group-hover:bg-[#0D1E3B] group-hover:text-white">
            {getInitials(thread.user.username)}
          </div>
          <div className="uppercase tracking-wide text-[9px]">
            <span className="text-[#203565]/50 font-medium">POR:</span>{" "}
            <span className="text-[#0D1E3B] font-lato">{thread.user.username}</span>
          </div>
        </div>
        <div className="bg-[#F4F0E8]/50 border border-[#203565]/5 px-3 py-2 rounded-xl text-[9px] font-black tracking-tight text-[#0D1E3B] transition-colors group-hover:bg-[#0D1E3B] group-hover:text-white whitespace-nowrap shadow-sm">
          {thread.replyCount} RESPUESTAS
        </div>
      </div>
    </div>
  );
}