import React, { Dispatch, SetStateAction } from "react";
import { ForumThread, User } from "../../../../types/forum";
import { getInitials } from "../../../../utils/helpers";
import ImageGallery from "../../shared/ImageGallery";

interface ThreadDetailProps {
  activeThread: ForumThread;
  currentUser: User;
  isAdmin: boolean;
  setView: Dispatch<SetStateAction<"list" | "thread" | "create">>;
  setThreadToDelete: (id: string | null) => void;
  headerHeight: number;
  editingThread: boolean;
  openThreadEdit: () => void;
  cancelThreadEdit: () => void;
  saveThreadEdit: () => void;
  editThreadTitle: string;
  setEditThreadTitle: Dispatch<SetStateAction<string>>;
  editThreadContent: string;
  setEditThreadContent: Dispatch<SetStateAction<string>>;
  editThreadImages: string[];
  setEditThreadImages: Dispatch<SetStateAction<string[]>>;
  handleImageSelect: (e: React.ChangeEvent<HTMLInputElement>, currentImages: string[], setter: Dispatch<SetStateAction<string[]>>) => void;
  removeImage: (index: number, setter: Dispatch<SetStateAction<string[]>>) => void;
  postsEndRef: React.RefObject<HTMLDivElement>;
  threadContainerRef: React.RefObject<HTMLDivElement>;
  editingPostId: string | null;
  setEditingPostId: Dispatch<SetStateAction<string | null>>;
  editContent: string;
  setEditContent: Dispatch<SetStateAction<string>>;
  editImages: string[];
  setEditImages: Dispatch<SetStateAction<string[]>>;
  handleUpdatePost: (postId: string) => void;
  setPostToDelete: (id: string | null) => void;
}

export default function ThreadDetail(props: ThreadDetailProps) {
  const { 
    activeThread, currentUser, isAdmin, setView, setThreadToDelete, headerHeight, 
    editingThread, openThreadEdit, cancelThreadEdit, saveThreadEdit, 
    editThreadTitle, setEditThreadTitle, editThreadContent, setEditThreadContent, 
    editThreadImages, setEditThreadImages, handleImageSelect, removeImage, 
    postsEndRef, threadContainerRef, 
    editingPostId, setEditingPostId, editContent, setEditContent, 
    setEditImages, handleUpdatePost, setPostToDelete 
  } = props;

  return (
    <div className="space-y-6 max-w-full overflow-hidden">
      
      {/* BARRA SUPERIOR RESPONSIVA (Usa flex-wrap para celulares) */}
      <div className="flex flex-wrap gap-3 px-1 justify-between items-center mb-2">
        <button onClick={() => setView("list")} className="text-[10px] md:text-[11px] text-[#C5A28C] hover:text-[#0D1E3B] uppercase font-black tracking-[0.15em] flex items-center gap-1 md:gap-2 transition-colors shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3 h-3"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
          Volver al Muro
        </button>

        {(activeThread.user.id === currentUser.id || isAdmin) && !editingThread && (
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={openThreadEdit} className="text-[9px] md:text-[10px] text-[#0D1E3B] bg-[#F4F0E8]/50 border border-[#203565]/10 hover:bg-white hover:border-[#C5A28C] px-3 md:px-4 py-2 rounded-xl uppercase font-black tracking-widest transition-all shadow-sm">
              Editar
            </button>
            <button onClick={() => setThreadToDelete(activeThread.id)} className="text-[9px] md:text-[10px] text-white bg-[#FF3B30] hover:bg-red-700 px-3 md:px-4 py-2 rounded-xl uppercase font-black tracking-widest transition-all shadow-sm">
              Eliminar
            </button>
          </div>
        )}
      </div>

      <div ref={threadContainerRef} className="bg-white p-5 md:p-8 rounded-[1.25rem] border-l-4 border-[#C5A28C] shadow-sm relative w-full box-border" style={{ scrollMarginTop: headerHeight + 16 }}>
        
        {editingThread ? (
          /* MODO EDICIÓN */
          <div className="space-y-4 animate-fade-in">
            <h3 className="font-black text-[#0D1E3B] uppercase tracking-wider mb-4 border-b border-[#F4F0E8] pb-2 text-xs md:text-sm">Editando Propuesta Principal</h3>
            <div>
              <label className="block text-[#203565] font-lato text-[10px] tracking-widest uppercase mb-1">Título</label>
              <input type="text" value={editThreadTitle} onChange={e => setEditThreadTitle(e.target.value)} className="w-full bg-[#F4F0E8]/50 border border-[#203565]/20 rounded-xl px-4 py-2.5 text-xs md:text-sm font-lato text-[#0D1E3B] focus:outline-none focus:border-[#C5A28C] transition-all" />
            </div>
            <div>
              <label className="block text-[#203565] font-lato text-[10px] tracking-widest uppercase mb-1">Contenido</label>
              <textarea value={editThreadContent} onChange={e => setEditThreadContent(e.target.value)} rows={6} className="w-full bg-[#F4F0E8]/50 border border-[#203565]/20 rounded-xl px-4 py-2.5 text-xs md:text-sm text-[#0D1E3B] focus:outline-none focus:border-[#C5A28C] transition-all resize-none" />
            </div>
            
            <div className="bg-[#F4F0E8]/40 border border-dashed border-[#203565]/20 rounded-xl p-3 md:p-4">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[9px] md:text-[10px] font-lato text-[#203565] tracking-widest uppercase">Imágenes Adjuntas</span>
                <label className={`cursor-pointer bg-white border border-[#203565]/20 text-[#0D1E3B] px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-colors ${editThreadImages.length >= 3 ? 'opacity-50 pointer-events-none' : ''}`}>
                  <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => handleImageSelect(e, editThreadImages, setEditThreadImages)} disabled={editThreadImages.length >= 3}/>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 mr-2 inline-block"><path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5A2.25 2.25 0 015.25 5.25h13.5A2.25 2.25 0 0121 7.5v9a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 16.5v-9z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  Adjuntar
                </label>
              </div>
              {editThreadImages.length > 0 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {editThreadImages.map((img, idx) => (
                    <div key={idx} className="relative shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden group">
                      <img src={img} alt="preview" className="w-full h-full object-cover" />
                      <button type="button" onClick={() => removeImage(idx, setEditThreadImages)} className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity text-[10px] leading-none">X</button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 md:gap-3 pt-2">
              <button onClick={cancelThreadEdit} className="px-4 py-2 rounded-xl text-[10px] md:text-xs font-lato uppercase tracking-widest text-[#203565] hover:bg-[#F4F0E8] transition-colors">Cancelar</button>
              <button onClick={saveThreadEdit} className="bg-[#C5A28C] text-[#0D1E3B] px-4 md:px-6 py-2 rounded-xl text-[10px] md:text-xs font-lato uppercase tracking-widest hover:bg-[#0D1E3B] hover:text-white transition-all shadow-md">Guardar</button>
            </div>
          </div>
        ) : (
          /* MODO LECTURA DEL TEMA */
          <>
            <h2 className="text-lg md:text-2xl font-black text-[#0D1E3B] leading-tight tracking-wide break-words">{activeThread.title}</h2>
            
            {/* AUTOR RESPONSIVO */}
            <div className="flex items-start md:items-center gap-2 md:gap-3 mt-4 border-b border-[#F4F0E8] pb-4 mb-4">
              <div className="shrink-0 bg-[#0D1E3B] text-white w-8 h-8 md:w-9 md:h-9 rounded-md flex items-center justify-center text-[9px] md:text-[10px] font-black">
                {getInitials(activeThread.user.username)}
              </div>
              <div className="flex-1 flex flex-col justify-center gap-0.5 text-[8px] md:text-[9px] font-lato uppercase tracking-widest text-[#203565]/60">
                <div className="flex flex-wrap gap-1 md:gap-1.5 items-center">
                  <span>Autor:</span>
                  <span className="text-[#C5A28C] font-black">{activeThread.user.username}</span>
                </div>
                <span>{new Date(activeThread.createdAt).toLocaleString("es-MX", { day: 'numeric', month: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' })}</span>
              </div>
            </div>

            <p className="text-xs md:text-sm whitespace-pre-wrap text-[#0D1E3B] leading-relaxed break-words">{activeThread.content}</p>
            <div className="mt-4">
              <ImageGallery images={activeThread.images || []} />
            </div>
          </>
        )}
      </div>

      <div className="px-2 pt-2 md:pt-4">
        <h3 className="font-black text-[#203565] uppercase tracking-wider text-[10px] md:text-xs border-b border-[#203565]/10 pb-2 md:pb-3">Intervenciones ({activeThread.posts?.length || 0})</h3>
      </div>
      
      {/* COMENTARIOS RESPONSIVOS */}
      <div className="space-y-4 mb-32 w-full box-border">
        {activeThread.posts?.map((post, index) => {
            const isMine = post.user.id === currentUser.id;
            const itemKey = post.id ? `${post.id}` : `${post.user.id ?? 'user'}-${index}`;
            return (
              <div key={itemKey} className={`flex flex-col ${isMine ? "items-end" : "items-start"} w-full`}>
                <div className="flex items-center gap-1.5 mb-1 px-2 text-[9px] md:text-[10px] font-lato tracking-wider uppercase text-[#203565]/60">
                  <span>{isMine ? "Tú" : post.user.username}</span>
                  <span>•</span>
                  <span>{new Date(post.createdAt).toLocaleTimeString("es-MX", {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
                
                <div className={`p-3 md:p-4 rounded-2xl shadow-sm border max-w-[95%] md:max-w-[85%] w-full box-border ${isMine ? "bg-[#0D1E3B] text-white border-[#0D1E3B] rounded-tr-sm" : "bg-white border border-[#203565]/10 text-[#0D1E3B] rounded-tl-sm"}`}>
                  {editingPostId === post.id ? (
                     <div className="space-y-3">
                     <textarea value={editContent} onChange={e => setEditContent(e.target.value)} rows={3} className={`w-full p-3 rounded-xl text-xs md:text-sm focus:outline-none focus:ring-2 transition-all resize-none ${isMine ? "bg-white/10 text-white placeholder-white/50 focus:ring-white/30" : "bg-[#F4F0E8]/50 text-[#0D1E3B] focus:ring-[#C5A28C]/50"}`} />
                     <div className="flex justify-end gap-2 mt-2">
                       <button onClick={() => setEditingPostId(null)} className={`px-3 py-1.5 rounded-lg text-[9px] font-lato uppercase tracking-widest ${isMine ? 'text-white/70' : 'text-[#203565]'}`}>Cancelar</button>
                       <button onClick={() => handleUpdatePost(post.id)} className={`px-3 py-1.5 rounded-lg text-[9px] font-lato uppercase tracking-widest ${isMine ? 'bg-white text-[#0D1E3B]' : 'bg-[#C5A28C] text-[#0D1E3B]'}`}>Guardar</button>
                     </div>
                   </div>
                  ) : (
                    <>
                      <p className="text-[11px] md:text-sm whitespace-pre-wrap leading-relaxed break-words">{post.content}</p>
                      <div className="mt-2">
                        <ImageGallery images={post.images || []} />
                      </div>
                      {(isMine || isAdmin) && (
                        <div className={`flex justify-end gap-3 mt-3 pt-3 border-t ${isMine ? "border-white/10" : "border-[#203565]/10"}`}>
                          {isMine && <button onClick={() => { setEditingPostId(post.id); setEditContent(post.content); setEditImages(post.images || []); }} className={`text-[8px] md:text-[9px] font-lato uppercase tracking-wider ${isMine ? "text-white/70" : "text-[#203565]/60"}`}>Editar</button>}
                          <button onClick={() => setPostToDelete(post.id)} className={`text-[8px] md:text-[9px] font-lato uppercase tracking-wider ${isMine ? "text-red-300" : "text-red-500"}`}>Borrar</button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            )
        })}
        <div ref={postsEndRef} />
      </div>
    </div>
  );
}