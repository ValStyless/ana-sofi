import React, { Dispatch, SetStateAction } from "react";

interface ThreadCreateProps {
  newTitle: string;
  setNewTitle: (val: string) => void;
  newContent: string;
  setNewContent: (val: string) => void;
  threadImages: string[];
  setThreadImages: React.Dispatch<React.SetStateAction<string[]>>;
  handleImageSelect: (e: React.ChangeEvent<HTMLInputElement>, current: string[], setter: React.Dispatch<React.SetStateAction<string[]>>) => void;
  removeImage: (idx: number, setter: React.Dispatch<React.SetStateAction<string[]>>) => void;
  handleCreateThread: (e: React.FormEvent) => void;
  setView: Dispatch<SetStateAction<"list" | "thread" | "create">>;
  sending: boolean;
}

export default function ThreadCreate(props: ThreadCreateProps) {
  const { newTitle, setNewTitle, newContent, setNewContent, threadImages, setThreadImages, handleImageSelect, removeImage, handleCreateThread, setView, sending } = props;

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl border border-[#203565]/10 shadow-xl max-w-2xl mx-auto">
      <h2 className="font-black text-lg mb-2 uppercase tracking-wider text-[#0D1E3B]">Abrir un debate ciudadano</h2>
      <form onSubmit={handleCreateThread} noValidate className="space-y-5">
        <div>
          <label className="block text-[#203565] font-lato text-[10px] tracking-widest uppercase mb-2">Asunto Principal</label>
          <input 
            type="text" value={newTitle} onChange={e => setNewTitle(e.target.value)} required 
            className="w-full bg-[#F4F0E8]/40 border border-[#203565]/20 rounded-xl px-4 py-3.5 text-sm text-[#0D1E3B] focus:outline-none focus:border-[#C5A28C] focus:bg-white transition-all shadow-inner"
            placeholder="Escribe un título claro y conciso..."
          />
        </div>
        <div>
          <label className="block text-[#203565] font-lato text-[10px] tracking-widest uppercase mb-2">Exposición del Motivo / Propuesta</label>
          <textarea 
            value={newContent} onChange={e => setNewContent(e.target.value)} required rows={6}
            className="w-full bg-[#F4F0E8]/40 border border-[#203565]/20 rounded-xl px-4 py-3.5 text-sm text-[#0D1E3B] focus:outline-none focus:border-[#C5A28C] focus:bg-white transition-all resize-none shadow-inner"
            placeholder="Escribe detalladamente tu perspectiva o idea..."
          />
        </div>
        
        <div className="bg-[#F4F0E8]/40 border border-dashed border-[#203565]/20 rounded-xl p-4">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-lato text-[#203565] tracking-widest uppercase">Evidencia Fotográfica (Max. 3)</span>
            <label className={`cursor-pointer bg-white border border-[#203565]/20 text-[#0D1E3B] hover:border-[#C5A28C] hover:text-[#C5A28C] px-3 py-1.5 rounded-lg text-[9px] font-black uppercase flex items-center gap-1 transition-colors ${threadImages.length >= 3 ? 'opacity-50 pointer-events-none' : ''}`}>
              <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => handleImageSelect(e, threadImages, setThreadImages)} disabled={threadImages.length >= 3}/>
              Adjuntar
            </label>
          </div>
          {threadImages.length > 0 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {threadImages.map((img, idx) => (
                <div key={idx} className="relative shrink-0 w-24 h-24 rounded-lg border border-[#203565]/20 overflow-hidden group">
                  <img src={img} alt="preview" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => removeImage(idx, setThreadImages)} className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                    X
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-3 justify-end pt-2">
          <button type="button" onClick={() => setView("list")} className="px-5 py-3 rounded-xl text-xs font-lato uppercase tracking-widest text-[#203565] hover:bg-[#F4F0E8] transition-colors">Cancelar</button>
          <button type="submit" disabled={sending} className="bg-[#0D1E3B] text-white px-7 py-3 rounded-xl text-xs font-lato uppercase tracking-widest hover:bg-[#C5A28C] transition-all duration-300 shadow-md disabled:opacity-50">
            {sending ? "Transmitiendo..." : "Publicar en Muro"}
          </button>
        </div>
      </form>
    </div>
  );
}