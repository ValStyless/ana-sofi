import React from "react";

interface ReplyFooterProps {
  postImages: string[];
  setPostImages: React.Dispatch<React.SetStateAction<string[]>>;
  handleImageSelect: any;
  removeImage: any;
  newContent: string;
  setNewContent: (val: string) => void;
  handleCreatePost: (e: React.FormEvent) => void;
  sending: boolean;
  replyInputRef: React.RefObject<HTMLInputElement>;
}

export default function ReplyFooter({ postImages, setPostImages, handleImageSelect, removeImage, newContent, setNewContent, handleCreatePost, sending, replyInputRef }: ReplyFooterProps) {
  return (
    <footer className="bg-white p-3 md:p-6 sticky bottom-0 z-20 shadow-[0_-10px_40px_rgba(13,30,59,0.08)] w-full box-border">
      <div className="max-w-4xl mx-auto flex flex-col gap-2 w-full">
        
        {/* GALERÍA DE PREVIEW DE IMÁGENES */}
        {postImages.length > 0 && (
          <div className="flex gap-2 mb-1 overflow-x-auto pb-1">
            {postImages.map((img, idx) => (
              <div key={idx} className="relative shrink-0 w-12 h-12 rounded-xl border border-[#203565]/20 overflow-hidden group">
                <img src={img} alt="preview" className="w-full h-full object-cover" />
                <button type="button" onClick={() => removeImage(idx, setPostImages)} className="absolute inset-0 bg-red-600/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">X</button>
              </div>
            ))}
          </div>
        )}

        {/* FORMULARIO RESPONSIVO */}
        <form onSubmit={handleCreatePost} className="flex gap-2 md:gap-3 relative items-center w-full">
          
          <label className={`cursor-pointer shrink-0 bg-[#F4F0E8]/20 border border-[#203565]/20 hover:border-[#C5A28C] hover:text-[#C5A28C] text-[#203565] px-3 md:px-5 py-2.5 md:py-3 rounded-xl flex items-center justify-center transition-colors font-mono text-[10px] md:text-[11px] font-lato ${postImages.length >= 3 ? 'opacity-50 pointer-events-none' : ''}`}>
            <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => handleImageSelect(e, postImages, setPostImages)} disabled={postImages.length >= 3} />
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 mr-2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5A2.25 2.25 0 015.25 5.25h13.5A2.25 2.25 0 0121 7.5v9a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 16.5v-9z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
         </label>
          
          {/* El min-w-0 es vital aquí para evitar que el input rompa el contenedor en celulares */}
          <input
            ref={replyInputRef}
            type="text"
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            placeholder="Añadir un comentario..."
            disabled={sending}
            className="flex-1 min-w-0 bg-white border border-[#C5A28C]/50 rounded-xl px-3 md:px-5 py-2.5 md:py-3 text-[10px] md:text-xs font-lato text-[#0D1E3B] focus:outline-none focus:border-[#0D1E3B] transition-all disabled:opacity-50"
          />
          
          <button type="submit" disabled={(!newContent.trim() && postImages.length === 0) || sending} className="shrink-0 bg-[#0D1E3B] hover:bg-[#203565] text-white px-4 md:px-8 py-2.5 md:py-3 rounded-xl font-black tracking-widest text-[9px] md:text-[10px] uppercase transition-all duration-300 disabled:opacity-40 shadow-sm">
            {sending ? "..." : "Comentar"}
          </button>

        </form>
      </div>
    </footer>
  );
}