"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Bell, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

export default function MissionAccomplishedPage() {
  const router = useRouter();
  const [showReport, setShowReport] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);
  const [glowIntensity, setGlowIntensity] = useState(50);
  const [confettiDots, setConfettiDots] = useState<Array<{ id: number; left: string; top: string; icon: string; color: string; duration: string; destX: string; destY: string }>>([]);

  // Transition Logic
  useEffect(() => {
    const timer1 = setTimeout(() => {
      setShowOverlay(false);
      setTimeout(() => setShowReport(true), 1000);
    }, 2500);
    return () => clearTimeout(timer1);
  }, []);

  // Confetti Engine
  const spawnConfetti = useCallback((x?: number, y?: number) => {
    const colors = ['#cc97ff', '#f673b7', '#ff95a0', '#FFD700'];
    const icons = ['favorite', 'bolt', 'star'];
    const count = 12;
    
    let originX = x ?? (typeof window !== "undefined" ? window.innerWidth / 2 : 500);
    let originY = y ?? (typeof window !== "undefined" ? window.innerHeight / 2 : 400);

    const newDots = Array.from({ length: count }).map((_, i) => ({
      id: Date.now() + i,
      left: `${originX}px`,
      top: `${originY}px`,
      icon: icons[Math.floor(Math.random() * icons.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: `${1000 + Math.random() * 1000}ms`,
      destX: `${(Math.random() - 0.5) * 400}px`,
      destY: `${(Math.random() - 0.5) * 400}px`
    }));

    setConfettiDots(prev => [...prev, ...newDots]);

    // Cleanup after animation
    setTimeout(() => {
      setConfettiDots(prev => prev.filter(p => !newDots.find(n => n.id === p.id)));
    }, 2000);
  }, []);

  // Initial Fanfare on load
  useEffect(() => {
    const interval = setInterval(() => {
      spawnConfetti();
    }, 300);
    setTimeout(() => clearInterval(interval), 2000);
    return () => clearInterval(interval);
  }, [spawnConfetti]);

  return (
    <div 
      className="bg-[#050505] text-white font-body selection:bg-primary selection:text-black overflow-hidden h-screen cursor-pointer"
      onClick={(e) => spawnConfetti(e.clientX, e.clientY)}
    >
      {/* Background Dots */}
      <div className="fixed inset-0 bg-[radial-gradient(circle,#333_1px,transparent_1px)] bg-[size:30px_30px] opacity-40 pointer-events-none" />

      {/* Mesh Gradients Background Clouds with Dynamic Intensity */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden transition-all duration-300">
        <div 
          className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary rounded-full transition-all duration-300"
          style={{ opacity: (glowIntensity / 100) * 0.4 + 0.1, filter: `blur(${120 * (glowIntensity/100 + 0.5)}px)` }}
        />
        <div 
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary rounded-full transition-all duration-300"
          style={{ opacity: (glowIntensity / 100) * 0.4 + 0.1, filter: `blur(${120 * (glowIntensity/100 + 0.5)}px)` }}
        />
      </div>

      {/* Confetti Render */}
      {confettiDots.map((dot) => (
        <span
          key={dot.id}
          className="material-symbols-outlined absolute pointer-events-none z-[100] animate-confetti flex items-center justify-center text-4xl"
          style={{
            left: dot.left,
            top: dot.top,
            color: dot.color,
            fontVariationSettings: "'FILL' 1",
            "--destX": dot.destX,
            "--destY": dot.destY,
            animationDuration: dot.duration
          } as React.CSSProperties}
        >
          {dot.icon}
        </span>
      ))}

      {/* Main Content Canvas */}
      <main className="relative min-h-screen w-full flex items-center justify-center p-4 md:p-6 overflow-hidden pt-24">
        
        {/* Glow Intensity Slider (Hidden on Small Screens) */}
        <div className="hidden md:flex fixed right-8 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-4">
          <div className="bg-[#111]/40 backdrop-blur-xl border border-white/10 p-6 rounded-3xl flex flex-col items-center gap-4 shadow-[0_0_60px_-15px_rgba(168,85,247,0.4)] h-[400px]">
            <div 
              className="text-[10px] font-headline text-primary uppercase tracking-widest text-vertical opacity-80"
              style={{ writingMode: "vertical-rl", transform: "rotate(-180deg)" }}
            >
              GLOW INTENSITY
            </div>
            
            <input 
              type="range"
              min="0"
              max="100"
              value={glowIntensity}
              onChange={(e) => setGlowIntensity(parseInt(e.target.value))}
              className="glow-slider w-2 h-full bg-neutral-800 rounded-full border border-white/5 appearance-none cursor-pointer"
              style={{ writingMode: "vertical-rl", direction: "rtl", WebkitAppearance: "slider-vertical" } as React.CSSProperties}
            />

            <div className="font-headline text-secondary text-sm font-bold mt-2">
              {glowIntensity}%
            </div>
          </div>
        </div>

        {/* Mission Success Report */}
        <div 
          className={cn(
            "relative z-10 w-full max-w-4xl flex flex-col items-center gap-8 transition-opacity duration-1000",
            showReport ? "opacity-100" : "opacity-0 pointer-events-none"
          )}
        >
          <div className="bg-[#111]/80 backdrop-blur rounded-2xl md:rounded-3xl p-6 md:p-10 shadow-[0_0_60px_-15px_rgba(168,85,247,0.4)] w-full border border-primary/20 flex flex-col items-center text-center mx-4">
            <h2 className="font-headline text-3xl md:text-4xl font-black tracking-tighter mb-2 text-primary uppercase">
              MISSION SUCCESS REPORT
            </h2>
            <div className="w-24 h-1 md:h-2 bg-gradient-to-r from-primary to-secondary mb-8 rounded-full" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mb-10">
              <div className="flex flex-col items-center gap-4 group">
                <div className="relative">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-[3px] md:border-4 border-primary p-1 group-hover:scale-105 transition-transform duration-500">
                    <img alt="Liza Avatar" className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoYClc5rZYRTZtDl6ndocEaB4h7w207Sr1akbsMnQ_tIBTY9du90GH6q6Dws4izY04hnLaRizfXFP7zHrVGA_bm-y-Tt1nWebLNTUfJq5sVYGkW_ztEr5vD_b8sAwoNb8ixTTTjs5UBfmyoJTy_2XnxiXt_XTrrwxtS3fDCzuHssrYLj0pVVYxy_mNEqK3JXhTH2_1nPKPAQnRKTtFjRE_snCwC99cc9OuIITzznNOuWyllFL1IV9i7dy2qc-GsrFqdljfxE3ygmGd"/>
                  </div>
                </div>
                <p className="font-headline text-lg md:text-xl font-bold bg-white/10 px-4 py-1.5 rounded-full">+625 XP</p>
              </div>

              <div className="flex flex-col items-center gap-4 group">
                <div className="relative">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-[3px] md:border-4 border-secondary p-1 group-hover:scale-105 transition-transform duration-500">
                    <img alt="Mark Avatar" className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBf7c4UDyqW3cuf6tDRE9EQOs2jD0q-nu8zojSpoqGlJwcDJmruFLgxIyydXZIfbtkk_k1oKebphjMH5UgwqQx3Psd1_38VW5IV9QvDrJeLkMgFwc8YKixUdx9FTia8K-ePEd0sYKdZRDI6-NBbXK0VW8Fl2JAU0MvljmMkRN5q9w1gSTnF1tpoaT6MDH-2DqQvQLZqiPZNbIK0AMYmRY1iv4ircNXHgFq2cAS9OH_XSlQmkp0gz1-auFeQxjC9WbZix7NmKCZdqSGw"/>
                  </div>
                </div>
                <p className="font-headline text-lg md:text-xl font-bold bg-white/10 px-4 py-1.5 rounded-full">+625 XP</p>
              </div>
            </div>

            <div className="bg-black/50 rounded-2xl p-6 md:p-8 border border-white/5 w-full max-w-lg mx-auto transform hover:scale-[1.02] transition-transform duration-500">
              <div className="text-neutral-500 uppercase tracking-[0.3em] text-[10px] md:text-xs mb-2 font-bold">Total Reward Unlocked</div>
              <div className="font-headline text-3xl md:text-5xl text-primary drop-shadow-[0_0_20px_rgba(204,151,255,0.8)] font-black uppercase">
                FINAL XP EARNED: <br className="md:hidden"/> +1,250
              </div>
            </div>
          </div>

          <button 
            onClick={() => router.push("/hub/solo")}
            className="group relative px-10 md:px-12 py-4 md:py-5 border-2 border-primary text-primary font-headline font-black text-sm md:text-base rounded-full overflow-hidden transition-all hover:bg-primary hover:text-black shadow-[0_0_30px_rgba(204,151,255,0.2)] mt-4 md:mt-0 active:scale-95"
          >
            <span className="relative z-10 tracking-[0.1em]">RETURN TO HUB</span>
            <div className="absolute inset-0 bg-primary/20 blur-xl scale-0 group-hover:scale-150 transition-transform duration-500" />
          </button>
        </div>

        {/* Overlay Intro Sequence */}
        {showOverlay && (
          <div className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center transition-opacity duration-1000">
            <div className="animate-shake relative">
              <div className="animate-flyOut">
                <h1 className="font-headline text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter text-center px-6 leading-none animate-shimmerText bg-[linear-gradient(90deg,#FFD700,#F472B6,#FFD700)] bg-[length:200%_auto] text-transparent bg-clip-text italic drop-shadow-2xl">
                  MISSION <br /> ACCOMPLISHED! <span className="text-white drop-shadow-none not-italic">⚡</span>
                </h1>
                <p className="text-neutral-400 mt-8 text-center uppercase tracking-[0.3em] sm:tracking-[0.4em] font-label text-xs sm:text-sm opacity-60 font-bold">
                  Quest reward sequence initializing...
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Styled JSX for animations */}
      <style jsx global>{`
        @keyframes shimmerText {
          to { background-position: 200% center; }
        }
        @keyframes flyOut {
          0% { transform: scale(0.1) rotate(0deg); opacity: 0; }
          50% { transform: scale(1.1) rotate(5deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes shake {
          0%, 100% { transform: translate(0, 0); }
          10%, 30%, 50%, 70%, 90% { transform: translate(-4px, 0); }
          20%, 40%, 60%, 80% { transform: translate(4px, 0); }
        }
        @keyframes confettiDrop {
          0% { transform: translate(0,0) rotate(0deg); opacity: 1; }
          100% { transform: translate(var(--destX), var(--destY)) rotate(360deg); opacity: 0; }
        }
        .animate-shimmerText {
          animation: shimmerText 3s linear infinite;
        }
        .animate-flyOut {
          animation: flyOut 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        .animate-shake {
          animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
        }
        .animate-confetti {
          animation: confettiDrop cubic-bezier(0, 0.9, 0.57, 1) forwards;
        }
      `}</style>
    </div>
  );
}
