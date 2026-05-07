"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { HelpCircle, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function MatchRevealPage() {
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState(29);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-body relative flex flex-col items-center justify-start overflow-x-hidden pt-32 pb-20 px-6">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(204,151,255,0.1)_1px,transparent_1px)] bg-[size:24px_24px] opacity-30" />
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-secondary/20 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 -right-20 w-80 h-80 bg-primary/20 rounded-full blur-[100px]" />
        <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-[100px]" />
      </div>

      <main className="relative z-10 flex-1 flex flex-col items-center w-full max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16 mt-8">
          <h1 className="font-headline font-black text-4xl md:text-6xl lg:text-7xl tracking-tighter uppercase italic bg-clip-text text-transparent bg-gradient-to-r from-secondary to-primary drop-shadow-[0_0_15px_rgba(246,115,183,0.6)] mb-4">
            TARGET ACQUIRED!
          </h1>
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-12 md:w-16 bg-gradient-to-r from-transparent to-secondary/50" />
            <span className="font-label font-bold text-[10px] tracking-[0.4em] text-secondary uppercase">Mission Briefing Active</span>
            <span className="h-[1px] w-12 md:w-16 bg-gradient-to-l from-transparent to-secondary/50" />
          </div>
        </div>

        {/* Match Interaction Zone */}
        <div className="relative flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 mb-20 w-full">
          {/* Central Halo Effect */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[400px] h-[300px] md:h-[400px] rounded-full shadow-[0_0_100px_20px_rgba(246,115,183,0.2),inset_0_0_60px_10px_rgba(246,115,183,0.1)] opacity-40 pointer-events-none" />
          
          {/* Left Card: User */}
          <div className="bg-white/5 backdrop-blur-2xl rounded-[2rem] w-full max-w-[280px] md:w-80 aspect-[3/4.2] relative z-10 flex flex-col p-6 group transition-all duration-500 hover:-rotate-2 hover:scale-[1.02] border border-white/5">
            <div className="relative flex-1 overflow-hidden rounded-[1.5rem] border border-white/10 mb-5 bg-[#1a1a1a]">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDg6rW0Ew2nN8PKCH0nF0lEwVQvh91Lyvk06UyjH_hPk4tn8_o6w72phbGgYmCR2u9G7VBNU-ufQ9NPg9hIomm6eLLuhUL42ZlZk1dRWxaJgLCCnuMYQzqDG_oBv2sDySd94wzaC2h-Cj5ESO407DX9jr-cy2KbYvb_WKlzyxIdwrY9BH-2sbGSeeS3MaErpT4lfQSKodrzW1jpd65JvEX5HEFBwbPz87VXKHqKdqVndqTWw6UAnY8cazncaYdLI9ELsCMsTy6I3J2r" 
                alt="Avatar for NEON_VIOLET" 
                className="w-full h-full object-cover grayscale contrast-125 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-[9px] font-label font-bold border border-blue-500/30 uppercase tracking-widest">
                  [ИНТРОВЕРТ]
                </span>
              </div>
            </div>
            <div>
              <h3 className="font-headline font-bold text-xl text-white tracking-tight">NEON_VIOLET</h3>
              <p className="font-label text-[10px] text-neutral-400 uppercase tracking-[0.25em] mt-1">Initiator Agent</p>
            </div>
          </div>

          {/* Connection Lightning Bolt */}
          <div className="relative z-20 flex items-center justify-center py-4 md:py-0">
            <div className="relative text-secondary drop-shadow-[0_0_20px_rgba(246,115,183,1)] animate-pulse">
              <Zap className="w-16 h-16 md:w-24 md:h-24 fill-secondary" />
            </div>
          </div>

          {/* Right Card: Match */}
          <div className="bg-white/5 backdrop-blur-2xl rounded-[2rem] w-full max-w-[280px] md:w-80 aspect-[3/4.2] relative z-10 flex flex-col p-6 group transition-all duration-500 hover:rotate-2 hover:scale-[1.02] border border-white/5">
            <div className="relative flex-1 overflow-hidden rounded-[1.5rem] border border-white/10 mb-5 bg-[#1a1a1a]">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBL1SK9Zmr3CgCTgWlfVNNkkoPVK_JZE3jr-146LNWZGUpneCE-qBXvk_0CS1SIH_GjxKRK-y4e1_dMi1hIF1KyOGv0BU2Wrld0dTR1oXDRQWvX0K_nDBRs_2PN73wVZNd_kuih2C1_qNWXjfDZZI75tyqNrNtIp-ApCU1nGWsfsqCUYsXwRNaYo5GxCG2nQrQ3g0DlXf1zkx0bUg_Ixvrmnftjcodvp-rbS10XbMYpBTZQFNNF3K6pW7IC7iKyuFr_QZk9M9L3LQrl" 
                alt="Avatar for UNKNOWN AGENT" 
                className="w-full h-full object-cover blur-2xl opacity-40 scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <HelpCircle className="w-20 h-20 text-white/20" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary/20 text-secondary text-[9px] font-label font-bold border border-secondary/30 uppercase tracking-widest">
                  [ЭКСТРАВЕРТ]
                </span>
              </div>
            </div>
            <div>
              <h3 className="font-headline font-bold text-xl text-white tracking-tight">UNKNOWN AGENT</h3>
              <p className="font-label text-[10px] text-neutral-400 uppercase tracking-[0.25em] mt-1">High Potential Asset</p>
            </div>
          </div>
        </div>

        {/* Synergy Meter */}
        <div className="flex flex-col items-center mb-16">
          <div className="relative w-28 h-28 mb-4">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle className="text-white/5" cx="50" cy="50" fill="transparent" r="42" stroke="currentColor" strokeWidth="6" />
              <circle 
                className="text-primary transition-all duration-1000 ease-out" 
                cx="50" cy="50" fill="transparent" r="42" stroke="currentColor" 
                strokeDasharray="263.8" 
                strokeDashoffset={263.8 - (98 / 100) * 263.8} 
                strokeLinecap="round" strokeWidth="6" 
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-headline font-black text-3xl text-primary drop-shadow-[0_0_10px_rgba(204,151,255,0.5)]">98</span>
            </div>
          </div>
          <p className="font-label font-bold text-xs tracking-[0.4em] text-neutral-400 uppercase">98% Synergy Detected</p>
        </div>

        {/* Action & Timer Section */}
        <div className="flex flex-col items-center gap-10 w-full max-w-sm pb-12">
          <div className="text-center">
            <div className="font-headline font-black text-5xl md:text-6xl text-white tracking-[0.2em] mb-2 drop-shadow-sm">
              00:{timeLeft.toString().padStart(2, '0')}
            </div>
            <p className="font-body text-[11px] text-neutral-400 max-w-[220px] leading-relaxed mx-auto opacity-80">
              Accept challenge before the Neural Link expires and signal becomes unstable.
            </p>
          </div>
          
          <div className="flex flex-col gap-5 w-full">
            <button 
              onClick={() => router.push("/quest/active")}
              className="w-full py-6 rounded-full bg-secondary text-black font-headline font-black text-sm tracking-[0.2em] uppercase flex items-center justify-center gap-2 shadow-[0_0_40px_rgba(246,115,183,0.4)] hover:shadow-[0_0_60px_rgba(246,115,183,0.6)] transition-all active:scale-[0.98]"
            >
              ACCEPT MISSION <Zap className="w-5 h-5 fill-black" />
            </button>
            <button 
              onClick={() => router.back()}
              className="w-full py-2 text-neutral-500 font-label font-bold text-[10px] tracking-[0.5em] uppercase hover:text-white transition-colors"
            >
              Decline
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}
