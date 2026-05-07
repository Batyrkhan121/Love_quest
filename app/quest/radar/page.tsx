"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Compass, Heart, Sparkles, Terminal, Activity, Zap, Settings2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function RadarPage() {
  const router = useRouter();
  const [dots, setDots] = useState([
    { top: "25%", left: "75%", color: "secondary", id: "092", text: "[M] 24km", pingDelay: "0s" },
    { top: "66%", left: "25%", color: "primary", id: "441", text: "[F] 0.5km", pingDelay: "1.5s" },
  ]);

  useEffect(() => {
    // Navigate automatically to Reveal screen after a certain time
    const timer = setTimeout(() => {
      router.push("/quest/reveal");
    }, 8000); // 8 seconds of radar scanning before match is "found"
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 bg-[#0a0a0a] text-white overflow-hidden zoom-out-entrance">
      {/* Background Grid & Scanline */}
      <div className="fixed inset-0 bg-[radial-gradient(circle,#494847_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 pointer-events-none" />
      <div className="fixed inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(246,115,183,0.05)_50%)] bg-[size:100%_4px] pointer-events-none opacity-30" />
      
      {/* Floating Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <Heart className="absolute top-[20%] left-[10%] text-primary/30 w-10 h-10 animate-[float_6s_ease-in-out_infinite] fill-primary/10" />
        <Zap className="absolute top-[60%] left-[80%] text-secondary/20 w-14 h-14 animate-[float_8s_ease-in-out_infinite_2s] fill-secondary/10" />
        <Sparkles className="absolute top-[80%] left-[15%] text-primary/40 w-8 h-8 animate-[float_7s_ease-in-out_infinite_1s]" />
        <Heart className="absolute top-[15%] left-[85%] text-secondary/30 w-12 h-12 animate-[float_6s_ease-in-out_infinite_3s] fill-secondary/10" />
      </div>

      <main className="relative z-10 flex flex-col items-center justify-center w-full h-full">
        {/* Animated Title */}
        <div className="text-center mb-0 md:mb-12 mt-12 md:mt-0">
          <h1 className="text-3xl md:text-5xl font-black font-headline tracking-tighter text-white mb-2 uppercase">
            СКАНИРОВАНИЕ <br className="md:hidden" /> ВСЕЛЕННОЙ <br className="hidden md:block" /> <span className="text-primary italic">UNIVERSE...</span>
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-neutral-500 font-label text-xs tracking-widest uppercase mt-4">
            <span className="flex items-center gap-2 bg-white/5 py-1 px-3 rounded-full border border-white/10">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" /> 
              SECTOR 7-G
            </span>
            <span className="text-neutral-700 hidden md:inline">|</span>
            <span className="bg-white/5 py-1 px-3 rounded-full border border-white/10">DEEP SPACE DATING ENABLED</span>
          </div>
        </div>

        {/* Radar System */}
        <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px] flex items-center justify-center mt-12 md:mt-0">
          {/* Outer Rings */}
          <div className="absolute inset-0 border border-primary/20 rounded-full" />
          <div className="absolute inset-10 border border-primary/15 rounded-full" />
          <div className="absolute inset-24 border border-primary/10 rounded-full" />
          
          {/* Rotating Sweep */}
          <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0%,rgba(204,151,255,0.4)_100%)] rounded-full opacity-60 animate-[spin_4s_linear_infinite]" />
          
          {/* Axis Lines */}
          <div className="absolute w-full h-px bg-primary/20" />
          <div className="absolute h-full w-px bg-primary/20" />
          
          {/* Central Core */}
          <div className="relative z-10 w-32 h-32 md:w-48 md:h-48 rounded-full bg-[#111] border border-primary/30 flex items-center justify-center shadow-[0_0_50px_rgba(204,151,255,0.2)]">
            <div className="text-center">
              <Compass className="text-primary w-12 h-12 md:w-16 md:h-16 mx-auto animate-pulse" />
              <p className="text-[10px] font-label font-bold text-primary mt-2">SEARCHING...</p>
            </div>
          </div>

          {/* Radar Echoes (Detected Entities) */}
          {dots.map((dot, idx) => (
            <div key={idx} className="absolute flex flex-col items-center" style={{ top: dot.top, left: dot.left }}>
              <div 
                className={cn(
                  "w-3 h-3 rounded-full animate-ping shadow-lg",
                  dot.color === "primary" ? "bg-primary shadow-primary/50" : "bg-secondary shadow-secondary/50"
                )} 
                style={{ animationDelay: dot.pingDelay, animationDuration: "2s" }}
              />
              <div className={cn(
                "px-2 py-1 rounded-md mt-2 border backdrop-blur-md absolute top-4 whitespace-nowrap hidden md:block",
                dot.color === "primary" ? "bg-black/80 border-primary/30" : "bg-black/80 border-secondary/30"
              )}>
                <p className={cn(
                  "text-[9px] font-mono",
                  dot.color === "primary" ? "text-primary" : "text-secondary"
                )}>
                  ENTITY_{dot.id}: {dot.text}
                </p>
              </div>
            </div>
          ))}

          <button 
            onClick={() => router.back()}
            className="absolute -bottom-16 md:bottom-0 md:-right-12 text-[10px] font-headline font-bold text-red-500/50 hover:text-red-500 hover:bg-red-500/10 px-4 py-2 md:py-1 rounded-full border border-red-500/20 transition-all duration-300 tracking-tighter shadow-lg hover:shadow-red-500/20"
          >
            ABORT SCAN
          </button>
        </div>
      </main>

      {/* Tech Metrics Panel (Left Sidebar Style) */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-6 z-20">
        <div className="bg-[#111]/80 backdrop-blur border border-white/5 p-4 rounded-lg border-l-4 border-l-primary w-48 shadow-xl">
          <p className="text-xs font-label text-neutral-400 mb-2 font-bold tracking-widest">CPU LOAD</p>
          <div className="w-full h-1 bg-neutral-800 rounded-full overflow-hidden">
            <div className="w-3/4 h-full bg-primary shadow-[0_0_10px_rgba(204,151,255,0.8)] animate-pulse" />
          </div>
        </div>
        <div className="bg-[#111]/80 backdrop-blur border border-white/5 p-4 rounded-lg border-l-4 border-l-secondary w-48 shadow-xl">
          <p className="text-xs font-label text-neutral-400 mb-2 font-bold tracking-widest">PING</p>
          <p className="text-2xl font-headline font-black text-white flex items-baseline leading-none">
            24<span className="text-xs font-bold text-secondary ml-1">MS</span>
          </p>
        </div>
        <div className="bg-[#111]/80 backdrop-blur border border-white/5 p-4 rounded-lg border-l-4 border-l-pink-400 w-48 shadow-xl">
          <p className="text-xs font-label text-neutral-400 mb-2 font-bold tracking-widest">SIGNAL</p>
          <div className="flex gap-1 items-end h-6">
            <div className="w-1.5 h-2 bg-pink-400 animate-pulse" />
            <div className="w-1.5 h-4 bg-pink-400 animate-pulse" style={{ animationDelay: "200ms" }} />
            <div className="w-1.5 h-6 bg-pink-400 animate-pulse" style={{ animationDelay: "400ms" }} />
            <div className="w-1.5 h-3 bg-neutral-700" />
            <div className="w-1.5 h-2 bg-neutral-700" />
          </div>
        </div>
      </div>

      {/* Status Card (Bottom Console) */}
      <div className="fixed bottom-6 md:bottom-12 w-[90%] max-w-2xl bg-[#111]/90 backdrop-blur-2xl rounded-2xl p-4 md:p-6 border border-white/10 shadow-2xl flex flex-col md:flex-row items-center gap-4 md:gap-6 z-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary" />
        <div className="shrink-0 hidden md:block">
          <div className="w-16 h-16 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary border border-secondary/20 shadow-inner">
            <Terminal className="w-8 h-8" />
          </div>
        </div>
        <div className="flex-1 w-full space-y-2">
          <div className="flex items-center gap-2 flex-wrap pb-2 border-b border-white/5">
            <span className="text-[10px] md:text-xs font-mono font-bold text-secondary uppercase bg-secondary/10 px-2 py-0.5 rounded">[SYSTEM OK]</span>
            <span className="text-[10px] md:text-xs text-neutral-500 font-mono">:: LIVE FEED</span>
            <span className="text-[10px] font-mono text-green-500/80 ml-auto hidden sm:inline">[AMBIENT_NOISE: SCANNING]</span>
            <span className="text-[10px] font-mono text-primary animate-pulse ml-2 hidden sm:inline">[RADAR_PING]</span>
          </div>
          <div className="text-[10px] md:text-xs font-mono text-white/80 space-y-1">
            <p className="animate-pulse">{">"} Checking compatibility protocol... <span className="text-green-400 font-bold ml-1">EXECUTING</span></p>
            <p className="text-neutral-400">{">"} Analyzing bio-rhythm in Sector 7-G</p>
            <p className="text-primary font-bold">{">"} Narrowing down match vector coordinates...</p>
          </div>
        </div>
        <div className="shrink-0 flex gap-2 self-end md:self-center w-full md:w-auto mt-2 md:mt-0 pt-2 md:pt-0 border-t md:border-t-0 border-white/5">
          <button className="flex-1 md:flex-none p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white border border-white/10 flex justify-center">
            <Settings2 className="w-4 h-4 md:w-5 md:h-5" />
          </button>
          <button className="flex-1 md:flex-none p-3 rounded-full bg-primary text-black hover:scale-110 transition-transform shadow-[0_0_15px_rgba(204,151,255,0.4)] flex justify-center">
            <Activity className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(15px, -15px) rotate(5deg); }
          100% { transform: translate(0, 0) rotate(0deg); }
        }
        .zoom-out-entrance {
          animation: zoom-out 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes zoom-out {
          0% { transform: scale(1.1); opacity: 0; filter: blur(5px); }
          100% { transform: scale(1); opacity: 1; filter: blur(0px); }
        }
      `}</style>
    </div>
  );
}
