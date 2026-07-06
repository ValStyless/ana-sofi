import React, { useRef, useState, useEffect } from "react";
import { SKILL_TAGS } from "./data";
import { useSectionImage } from "../../hooks/useSectionImage"; 
import anaHeroFallback from "../../assets/ana-hero.webp";
import video1 from "../../assets/video1.mp4"; 

export default function ProfileImage() {
  const imageSrc = useSectionImage("sobre_mi", anaHeroFallback);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [activePanel, setActivePanel] = useState<"video" | "image">("video");
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && activePanel === "video") {
          video.play()
            .then(() => setIsPlaying(true))
            .catch((err) => console.log("Autoplay:", err));
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(video);
    return () => { if (video) observer.unobserve(video); };
  }, [activePanel]);

  const handleVideoClick = () => {
    if (activePanel !== "video") {
      setActivePanel("video");
      return;
    }
    if (videoRef.current) {
      if (isPlaying && videoRef.current.muted) {
        videoRef.current.muted = false;
        return;
      }
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.muted = false;
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleImageClick = () => {
    if (activePanel !== "image") {
      setActivePanel("image");
      if (videoRef.current && isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="lg:col-span-7 w-full flex flex-col justify-center relative mt-6 lg:mt-0 font-lato">
      
      {/* MARCO DEL ACORDEÓN: Ahora adaptado a cristal esmerilado claro */}
      <div className="flex w-full aspect-[16/10] md:h-[500px] gap-3 p-2 bg-[#E5CCB3]/30 backdrop-blur-xl border border-[#C5A28C]/40 rounded-[2.5rem] shadow-[0_20px_50px_rgba(197,162,140,0.25)] z-10">
        
        {/* PANEL 1: ENTREVISTA */}
        <div 
          onClick={handleVideoClick}
          className={`relative h-full overflow-hidden transition-all duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] rounded-[1.8rem] ${
            activePanel === "video" 
              ? "flex-[4] md:flex-[5] border border-[#C5A28C] shadow-[0_0_40px_rgba(197,162,140,0.4)]" 
              : "flex-[1] cursor-pointer border border-[#C5A28C]/30 group bg-[#F4F0E8]"
          }`}
        >
          <video
            ref={videoRef}
            src={video1}
            className="absolute inset-0 w-full h-full object-cover"
            playsInline
            muted
            loop
            controls={isPlaying && activePanel === "video"}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />

          {!isPlaying && activePanel === "video" && (
            <div className="absolute inset-0 bg-[#0D1E3B]/20 flex flex-col items-center justify-center cursor-pointer transition-colors hover:bg-[#0D1E3B]/10">
              <div className="w-16 h-16 bg-[#0D1E3B] rounded-full text-[#F4F0E8] flex items-center justify-center transition-transform hover:scale-110 shadow-lg border-2 border-white/10">
                <svg className="w-8 h-8 ml-1 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              </div>
              <span className="mt-4 text-[#0D1E3B] text-[10px] tracking-[0.3em] font-black uppercase animate-pulse">
                Reanudar Entrevista
              </span>
            </div>
          )}

          <div className={`absolute inset-0 bg-[#0D1E3B]/80 flex items-center justify-center transition-opacity duration-700 ${activePanel === "video" ? "opacity-0 pointer-events-none" : "opacity-100 group-hover:bg-[#0D1E3B]/60"}`}>
            <span className="text-[#C5A28C] font-black tracking-[0.4em] uppercase text-xs transform -rotate-90 whitespace-nowrap">
              Entrevista
            </span>
          </div>
        </div>

        {/* PANEL 2: FOTOGRAFÍA */}
        <div 
          onClick={handleImageClick}
          className={`relative h-full overflow-hidden transition-all duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] rounded-[1.8rem] ${
            activePanel === "image" 
              ? "flex-[4] md:flex-[5] border border-[#C5A28C] shadow-[0_0_40px_rgba(197,162,140,0.4)]" 
              : "flex-[1] cursor-pointer border border-[#C5A28C]/30 group bg-[#F4F0E8]"
          }`}
        >
          <img src={imageSrc} alt="Ana Sofi" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] ease-out hover:scale-105" />
          <div className={`absolute inset-0 bg-gradient-to-t from-[#0D1E3B]/40 via-transparent to-transparent transition-opacity duration-700 ${activePanel === "image" ? "opacity-100" : "opacity-0"}`} />
          <div className={`absolute inset-0 bg-[#0D1E3B]/80 flex items-center justify-center transition-opacity duration-700 ${activePanel === "image" ? "opacity-0 pointer-events-none" : "opacity-100 group-hover:bg-[#0D1E3B]/60"}`}>
            <span className="text-[#E5CCB3] font-black tracking-[0.4em] uppercase text-xs transform -rotate-90 whitespace-nowrap">
              Fotografía
            </span>
          </div>
        </div>

      </div>

      {/* PÍLDORAS DE SKILLS EN ARMONÍA CLARA */}
      <div className="flex flex-wrap justify-center lg:justify-end gap-2.5 mt-6 relative z-20 px-2 md:px-4">
        {SKILL_TAGS.map((tag, idx) => (
          <span 
            key={idx} 
            className="px-4 py-2 rounded-xl border border-[#C5A28C]/40 bg-[#E5CCB3]/40 backdrop-blur-sm text-[#0D1E3B] text-[10px] font-bold uppercase tracking-widest hover:border-[#0D1E3B] transition-all cursor-default shadow-sm"
          >
            {tag}
          </span>
        ))}
      </div>

    </div>
  );
}