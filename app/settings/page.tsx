"use client";
import React, { useState } from "react";
import { Bell, Zap, Globe, Eye, BrainCircuit, HeartCrack, LogOut, Trash2, ChevronRight, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const [pushAccess, setPushAccess] = useState(true);
  const [telegramLink, setTelegramLink] = useState(false);

  return (
    <div className="bg-[#0e0e0e] text-white font-body selection:bg-primary/30 selection:text-primary min-h-screen relative overflow-x-hidden pb-20">
      
      {/* Fixed Background Elements */}
      <div className="fixed inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:24px_24px] z-0 pointer-events-none" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-secondary/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none z-0" />
      
      <main className="relative z-10 pt-28 md:pt-32 pb-24 px-4 md:px-12 max-w-7xl mx-auto space-y-8">
        
        {/* Section 1: Hero Bento */}
        <section className="w-full">
          <div className="bg-neutral-900/60 backdrop-blur-2xl border border-white/10 rounded-2xl md:rounded-3xl p-8 md:p-16 flex flex-col items-center justify-center text-center relative overflow-hidden group">
            {/* Decorative background elements */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative mb-6 md:mb-8">
              <div className="w-28 h-28 md:w-44 md:h-44 rounded-full p-1 bg-gradient-to-tr from-secondary to-primary shadow-[0_0_20px_rgba(246,115,183,0.4),inset_0_0_10px_rgba(246,115,183,0.4)] animate-pulse">
                <img className="w-full h-full rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="User avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7hAxq5tIt8Yjay2KrUv0su7s29CyajtjU5nm03S2MJbqga--e-yP3xLXL4cV56aZ_jfRx-QOu3Cb9ocjdxwy-Pq6QWvLiCwo4hW42O1sv8_o3kFnKXEe8vHpv-zn7RtwXLWZMGalJLmobLvQEaIEP81pQaO_W46OwdYpwjpl2tihSnEvfiTRcsuTCAjKrRas9OIUTz5O_aXzAKCMTCglrqr6gPPrgB_HT6oju-YsfShDlWzY00bpjVuyyObDRmlgj30R4iEhZY_RH"/>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-secondary text-black px-3 py-1 rounded-full text-[10px] md:text-xs font-headline font-black tracking-widest uppercase shadow-lg">LVL 42</div>
            </div>
            
            <h1 className="font-headline font-black text-3xl sm:text-4xl md:text-6xl tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-secondary via-primary to-secondary bg-[length:200%_auto] animate-[gradient_3s_linear_infinite] uppercase">
              NEON_VIOLET
            </h1>
            
            <p className="text-neutral-400 font-body text-sm md:text-lg max-w-md mx-auto mb-8 md:mb-10">
              Last sync: 12 minutes ago from <span className="text-primary font-bold">Neo-Tokyo Protocol</span>
            </p>
            
            <button className="bg-neutral-800/60 backdrop-blur-xl border border-white/10 px-6 md:px-8 py-3 rounded-full font-headline font-bold text-[10px] md:text-xs tracking-widest uppercase hover:bg-white hover:text-black hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(204,151,255,0)] hover:shadow-[0_0_30px_rgba(204,151,255,0.3)]">
              EDIT PROTOCOL
            </button>
          </div>
        </section>

        {/* Section 2: Settings Grid (Asymmetrical) */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">
          
          {/* Card A: System Language */}
          <div className="md:col-span-4 bg-neutral-900/60 backdrop-blur-xl border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-8 hover:scale-[1.02] transition-all duration-500 cursor-pointer flex flex-col justify-between group h-48 md:h-auto">
            <div className="flex justify-between items-start mb-6 md:mb-12">
              <div className="bg-primary/10 p-3 rounded-xl">
                <Globe className="text-primary w-5 h-5 md:w-6 md:h-6" />
              </div>
              <span className="text-[9px] md:text-[10px] font-headline font-black tracking-tighter text-neutral-500 uppercase">Input Node</span>
            </div>
            <div>
              <h3 className="font-headline font-bold text-base md:text-lg mb-2 text-white">SYSTEM LANGUAGE</h3>
              <div className="flex items-center justify-between text-neutral-400 group-hover:text-primary transition-colors">
                <div className="flex items-center gap-2">
                  <span className="text-xs md:text-sm font-bold">🇺🇸</span>
                  <span className="font-body font-bold text-sm">ENGLISH</span>
                </div>
                <ChevronRight className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Card B: Visual Protocol */}
          <div className="md:col-span-8 bg-neutral-900/60 backdrop-blur-xl border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-8 hover:scale-[1.02] transition-all duration-500 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8">
              <Eye className="text-secondary w-20 h-20 md:w-32 md:h-32 opacity-10 group-hover:opacity-20 transition-opacity" />
            </div>
            <div className="max-w-md relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <Lock className="text-secondary w-5 h-5 md:w-6 md:h-6" />
                <h3 className="font-headline font-bold text-lg md:text-xl text-white uppercase">VISUAL PROTOCOL</h3>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between bg-black/50 p-4 rounded-xl border border-white/5 opacity-80 cursor-not-allowed">
                  <span className="font-body font-bold text-xs md:text-sm tracking-widest uppercase">DARK MODE</span>
                  <div className="w-12 h-6 bg-secondary rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                  </div>
                </div>
                <p className="text-red-400 font-body italic text-xs md:text-sm opacity-80">
                  "Light mode is corrupted. System core prevents activation."
                </p>
              </div>
            </div>
          </div>

          {/* Card C: Neural Sync */}
          <div className="md:col-span-12 bg-neutral-900/60 backdrop-blur-xl border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-8 hover:scale-[1.01] transition-all duration-500 group">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-8">
              <div className="flex items-center gap-4 md:gap-6">
                <div className="w-14 h-14 md:w-16 md:h-16 shrink-0 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-white/10 group-hover:rotate-12 transition-transform">
                  <BrainCircuit className="text-primary w-8 h-8 md:w-10 md:h-10" />
                </div>
                <div>
                  <h3 className="font-headline font-bold text-xl md:text-2xl text-white uppercase">NEURAL SYNC</h3>
                  <p className="text-neutral-400 font-body text-xs md:text-sm">Manage external interface connectivity</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto mt-4 md:mt-0">
                {/* Push Access Toggle */}
                <div 
                  className="flex-1 sm:flex-none flex items-center justify-between gap-6 bg-black/50 px-5 md:px-6 py-4 rounded-xl border border-white/5 cursor-pointer hover:bg-black/70 transition-colors"
                  onClick={() => setPushAccess(!pushAccess)}
                >
                  <div className="flex flex-col">
                    <span className="text-[9px] md:text-[10px] font-headline font-bold text-neutral-500 uppercase tracking-widest">Notification</span>
                    <span className="font-body font-bold text-xs md:text-sm">PUSH ACCESS</span>
                  </div>
                  <div className={cn("w-10 h-5 rounded-full relative transition-colors duration-300", pushAccess ? "bg-primary" : "bg-neutral-700")}>
                    <div className={cn("absolute top-1 w-3 h-3 bg-white rounded-full transition-all duration-300", pushAccess ? "right-1" : "left-1")} />
                  </div>
                </div>
                
                {/* Telegram Link Toggle */}
                <div 
                  className="flex-1 sm:flex-none flex items-center justify-between gap-6 bg-black/50 px-5 md:px-6 py-4 rounded-xl border border-white/5 cursor-pointer hover:bg-black/70 transition-colors"
                  onClick={() => setTelegramLink(!telegramLink)}
                >
                  <div className="flex flex-col">
                    <span className="text-[9px] md:text-[10px] font-headline font-bold text-neutral-500 uppercase tracking-widest">Interface</span>
                    <span className="font-body font-bold text-xs md:text-sm">TELEGRAM LINK</span>
                  </div>
                  <div className={cn("w-10 h-5 rounded-full relative transition-colors duration-300", telegramLink ? "bg-secondary" : "bg-neutral-700")}>
                    <div className={cn("absolute top-1 w-3 h-3 bg-white rounded-full transition-all duration-300", telegramLink ? "right-1" : "left-1")} />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </section>

        {/* Section 3: Danger Zone */}
        <section className="pt-8 md:pt-12 relative">
          <div className="absolute inset-0 bg-red-500/5 blur-3xl rounded-full pointer-events-none" />
          
          <div className="flex items-center gap-4 mb-6 md:mb-8 relative">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-red-500/20" />
            <h2 className="font-headline font-black text-red-500 text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] uppercase whitespace-nowrap">Critical Security Override</h2>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-red-500/20" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <div className="bg-red-500/5 hover:bg-red-500/10 border border-red-500/20 rounded-xl md:rounded-2xl p-6 md:p-8 cursor-pointer transition-all duration-300 shadow-[0_0_40px_rgba(239,68,68,0.05)] hover:shadow-[0_0_40px_rgba(239,68,68,0.15)] group">
              <div className="flex items-center gap-3 md:gap-4 mb-4">
                <HeartCrack className="text-red-500 w-6 h-6 md:w-8 md:h-8 shrink-0" />
                <h4 className="font-headline font-bold text-sm md:text-base text-white uppercase tracking-tighter leading-tight">SEVER NEURAL LINK</h4>
              </div>
              <p className="text-neutral-400 font-body text-xs md:text-sm leading-relaxed mb-6">Disconnect all active matches and clear your current discovery queue. This action cannot be undone.</p>
              <span className="block text-red-500 font-headline font-bold text-[9px] md:text-[10px] tracking-widest opacity-60 md:opacity-0 group-hover:opacity-100 transition-opacity">PROCEED WITH CAUTION &gt;</span>
            </div>
            
            <div className="bg-black/40 hover:bg-red-500/10 border border-white/5 hover:border-red-500/20 rounded-xl md:rounded-2xl p-6 md:p-8 cursor-pointer transition-all duration-300 group">
              <div className="flex items-center gap-3 md:gap-4 mb-4">
                <LogOut className="text-neutral-500 group-hover:text-red-500 transition-colors w-6 h-6 md:w-8 md:h-8 shrink-0" />
                <h4 className="font-headline font-bold text-sm md:text-base text-white uppercase tracking-tighter leading-tight">TERMINATE SESSION</h4>
              </div>
              <p className="text-neutral-400 font-body text-xs md:text-sm leading-relaxed mb-6">Log out of the current device. Neural data will be encrypted and stored in the secure vault.</p>
              <span className="block text-neutral-500 group-hover:text-red-500 font-headline font-bold text-[9px] md:text-[10px] tracking-widest opacity-60 md:opacity-0 group-hover:opacity-100 transition-opacity">SHUTDOWN INITIATED &gt;</span>
            </div>
            
            <div className="bg-red-500/5 hover:bg-red-500/10 border border-red-500/20 hover:border-red-500/50 rounded-xl md:rounded-2xl p-6 md:p-8 cursor-pointer transition-all duration-300 group shadow-[0_0_20px_rgba(239,68,68,0.05)] hover:shadow-[0_0_40px_rgba(239,68,68,0.2)]">
              <div className="flex items-center gap-3 md:gap-4 mb-4">
                <Trash2 className="text-red-500 w-6 h-6 md:w-8 md:h-8 shrink-0" />
                <h4 className="font-headline font-bold text-sm md:text-base text-white uppercase tracking-tighter leading-tight">DELETE DIGITAL FOOTPRINT</h4>
              </div>
              <p className="text-neutral-400 font-body text-xs md:text-sm leading-relaxed mb-6">Permanently wipe all data from the secure vault. This action is irreversible.</p>
              <span className="block text-red-500 font-headline font-bold text-[9px] md:text-[10px] tracking-widest opacity-60 md:opacity-0 group-hover:opacity-100 transition-opacity">PERMANENT ERASE &gt;</span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-white/5 py-12 md:py-16 relative z-10 overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-10">
          <div className="flex flex-col items-center md:items-start gap-1 md:gap-2">
            <div className="font-headline font-bold text-neutral-500 text-lg md:text-xl tracking-tighter italic">DATE QUEST</div>
            <div className="font-body text-[9px] md:text-[10px] tracking-[0.2em] text-primary/60 font-bold uppercase">v.4.2.0 - STABLE PROTOCOL</div>
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            <a className="font-body font-bold text-[10px] md:text-xs tracking-widest uppercase text-neutral-500 hover:text-white hover:underline decoration-purple-500 underline-offset-8 transition-all" href="#">Privacy Policy</a>
            <a className="font-body font-bold text-[10px] md:text-xs tracking-widest uppercase text-neutral-500 hover:text-white hover:underline decoration-purple-500 underline-offset-8 transition-all" href="#">Terms of Engagement</a>
            <a className="font-body font-bold text-[10px] md:text-xs tracking-widest uppercase text-neutral-500 hover:text-white hover:underline decoration-purple-500 underline-offset-8 transition-all" href="#">Support</a>
            <a className="font-body font-bold text-[10px] md:text-xs tracking-widest uppercase text-neutral-500 hover:text-white hover:underline decoration-purple-500 underline-offset-8 transition-all" href="#">System Status</a>
          </div>
          <div className="text-neutral-600 font-body text-[9px] md:text-[10px] tracking-widest uppercase text-center md:text-right font-bold">
            © 2024 DATE QUEST PROTOCOL. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>

      {/* Styled JSX for animations */}
      <style jsx global>{`
        @keyframes gradient {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </div>
  );
}
