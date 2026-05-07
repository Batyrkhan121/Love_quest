"use client";
import React, { useState, useEffect } from "react";
import { Bell, Zap, User, Snowflake, Crown, Bomb, Lock, Camera, Map, HelpCircle, X, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

export default function VaultPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState({ title: "", icon: "explosion", desc: "" });
  const [tooltipText, setTooltipText] = useState("");
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [showTooltip, setShowTooltip] = useState(false);

  const openAchievementModal = (title: string, icon: string, desc: string) => {
    setModalData({ title, icon, desc });
    setModalOpen(true);
  };

  const showHint = (e: React.MouseEvent, text: string) => {
    setTooltipText(text);
    setTooltipPos({ x: e.clientX, y: e.clientY - 80 });
    setShowTooltip(true);

    setTimeout(() => {
      setShowTooltip(false);
    }, 3000);
  };

  return (
    <div className=" text-white font-body selection:bg-primary selection:text-black overflow-x-hidden min-h-screen relative pb-20">
      
      {/* Background Elements */}
      <div className="fixed inset-0 bg-[radial-gradient(circle,#333_1px,transparent_1px)] bg-[size:32px_32px] opacity-20 z-0 pointer-events-none" />
      <div 
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background: `radial-gradient(at 0% 0%, rgba(204, 151, 255, 0.15) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(246, 115, 183, 0.15) 0px, transparent 50%)`
        }}
      />

      {/* Floating Hearts */}
      <div className="fixed top-20 left-[10%] opacity-10 pointer-events-none z-0">
        <Heart className="w-24 h-24 fill-current" />
      </div>
      <div className="fixed bottom-40 right-[15%] opacity-10 pointer-events-none z-0">
        <Heart className="w-16 h-16 fill-current" />
      </div>
      <div className="fixed top-1/2 left-1/4 scale-75 opacity-10 pointer-events-none z-0">
        <Heart className="w-12 h-12 fill-current" />
      </div>

      {/* Main Content Canvas */}
      <main className="relative z-10 pt-32 pb-24 px-6 max-w-7xl mx-auto">
        
        {/* Stats Hero Section */}
        <section className="mb-16 md:mb-20 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-label text-primary uppercase tracking-[0.3em] mb-4 text-xs md:text-sm font-bold">Vault Progress</p>
              <h1 className="font-headline text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none">
                YOUR COLLECTION:<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">12 / 50 REWARDS</span>
              </h1>
            </div>
            <div className="flex flex-col items-end gap-2 w-full md:w-1/3 mt-4 md:mt-0">
              <div className="flex justify-between w-full font-label text-xs uppercase text-neutral-400 font-bold">
                <span>Rank: Gold Seeker</span>
                <span>24% Completed</span>
              </div>
              <div className="w-full h-4 bg-neutral-900 rounded-full overflow-hidden border border-white/5 relative">
                <div className="absolute inset-0 bg-primary/10 animate-pulse" />
                <div className="h-full bg-gradient-to-r from-primary via-secondary to-[#9c48ea] w-[24%] rounded-full shadow-[0_0_15px_rgba(204,151,255,0.6)]" />
              </div>
            </div>
          </div>
        </section>

        {/* Bento Achievement Grid */}
        <section className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 auto-rows-[160px] md:auto-rows-[180px] gap-4 md:gap-6">
          
          {/* ICEBREAKER */}
          <div 
            className="md:col-span-2 lg:col-span-3 lg:row-span-2 bg-neutral-800/40 backdrop-blur-md border border-white/10 p-6 md:p-8 flex flex-col justify-between group overflow-hidden relative cursor-help rounded-3xl hover:scale-[1.02] transition-transform duration-500"
            onClick={(e) => showHint(e, 'MISSION ACTIVE: Progress 0/5 matches. Send unique invites to start your journey!')}
          >
            <div className="absolute -right-4 -top-4 md:-right-10 md:-top-10 opacity-10 group-hover:opacity-20 transition-opacity">
              <Snowflake className="w-48 h-48 md:w-64 md:h-64 text-cyan-400" />
            </div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-label text-[10px] md:text-xs uppercase mb-4 md:mb-6 font-bold">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                Status: Open
              </div>
              <h3 className="font-headline text-2xl md:text-3xl font-bold uppercase tracking-tight text-white mb-2 leading-none">ICEBREAKER</h3>
              <p className="text-neutral-400 max-w-xs text-sm md:text-base leading-relaxed">Shatter the awkward silence on your first five matches with an original quest invitation.</p>
            </div>
            <div className="relative z-10 flex flex-wrap sm:flex-nowrap items-center gap-4 md:gap-6 mt-6 md:mt-8">
              <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-2xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] transition-all duration-500">
                <Snowflake className="w-8 h-8 md:w-10 md:h-10 text-cyan-400" />
              </div>
              <div>
                <p className="font-label text-[10px] md:text-xs text-neutral-400 uppercase font-bold">Rarity</p>
                <p className="font-headline text-base md:text-lg font-bold text-cyan-400 uppercase">Uncommon</p>
              </div>
            </div>
          </div>

          {/* KINGS OF THE SHOPPING CENTER */}
          <div className="md:col-span-2 lg:col-span-3 bg-neutral-800/40 backdrop-blur-md border border-white/10 p-6 flex flex-col justify-center relative overflow-hidden group rounded-3xl hover:scale-[1.02] transition-transform duration-500">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 font-label text-[10px] md:text-xs uppercase mb-3 font-bold">
                  In Progress
                </div>
                <h3 className="font-headline text-lg md:text-xl font-bold uppercase text-white leading-tight">KINGS OF THE SHOPPING CENTER</h3>
              </div>
              <Crown className="w-8 h-8 md:w-10 md:h-10 text-yellow-500 shrink-0 group-hover:scale-110 transition-transform" />
            </div>
            <div className="mt-4 md:mt-6">
              <div className="flex justify-between text-[9px] md:text-[10px] font-label uppercase text-neutral-400 mb-2 font-bold">
                <span>Checkpoints: 2 / 3</span>
                <span>Next: Food Court Duel</span>
              </div>
              <div className="w-full h-2 md:h-3 bg-black rounded-full overflow-hidden">
                <div className="h-full bg-yellow-400 w-[66%] shadow-[0_0_10px_rgba(250,204,21,0.5)]" />
              </div>
            </div>
          </div>

          {/* THE SOCIAL BOMB */}
          <div 
            className="md:col-span-2 lg:col-span-2 bg-neutral-800/40 backdrop-blur-md border border-white/10 p-6 flex flex-col items-center justify-center text-center group cursor-pointer rounded-3xl hover:scale-[1.02] transition-transform duration-500"
            onClick={() => openAchievementModal('THE SOCIAL BOMB', 'explosion', 'You\'ve successfully detonated social boundaries! This rare achievement marks your first major impact in the Date Quest universe.')}
          >
            <div className="relative mb-3 md:mb-4">
              <div className="absolute inset-0 bg-primary/20 blur-2xl group-hover:blur-3xl transition-all" />
              <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:rotate-12 transition-transform">
                <Bomb className="w-6 h-6 md:w-8 md:h-8 text-primary" />
              </div>
            </div>
            <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded bg-primary/10 text-primary font-label text-[9px] md:text-[10px] uppercase mb-2 font-bold">Unlocked</div>
            <h3 className="font-headline text-base md:text-lg font-bold uppercase text-white leading-tight mb-1">THE SOCIAL BOMB</h3>
            <p className="font-label text-[9px] md:text-[10px] text-neutral-400 uppercase tracking-widest font-bold">+500 XP EARNED</p>
          </div>

          {/* DOUBLE TROUBLE */}
          <div 
            className="md:col-span-2 lg:col-span-2 bg-neutral-900/40 border border-white/5 p-6 flex flex-col items-center justify-center text-center opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-help rounded-3xl"
            onClick={(e) => showHint(e, 'HOW TO UNLOCK? Complete 2 double dates in 24 hours to forge this bond.')}
          >
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center mb-3 md:mb-4">
              <Lock className="w-6 h-6 md:w-8 md:h-8 text-neutral-500" />
            </div>
            <h3 className="font-headline text-base md:text-lg font-bold uppercase text-neutral-400 leading-tight mb-1">DOUBLE TROUBLE</h3>
            <p className="font-body text-[10px] md:text-xs text-neutral-500">Requirement: Complete 2 double dates in 24 hours</p>
          </div>

          {/* SMALLER BENTO BOXES */}
          <div className="hidden lg:flex lg:col-span-1 bg-neutral-800/40 border border-white/10 items-center justify-center group rounded-3xl hover:scale-[1.02] transition-transform">
            <Camera className="w-8 h-8 text-neutral-600 group-hover:text-pink-400 transition-colors" />
          </div>
          <div className="hidden lg:flex lg:col-span-1 bg-neutral-800/40 border border-white/10 items-center justify-center group rounded-3xl hover:scale-[1.02] transition-transform">
            <Map className="w-8 h-8 text-neutral-600 group-hover:text-primary transition-colors" />
          </div>

          {/* MYSTERY REWARD */}
          <div className="md:col-span-4 lg:col-span-4 bg-gradient-to-br from-[#85145a]/20 to-transparent border border-white/10 p-6 flex flex-col sm:flex-row items-center sm:items-start md:items-center gap-6 md:gap-8 group overflow-hidden rounded-3xl hover:scale-[1.02] transition-transform duration-500 text-center sm:text-left">
            <div className="w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-full border-4 border-dashed border-secondary/30 flex items-center justify-center animate-[spin_10s_linear_infinite]">
              <HelpCircle className="w-8 h-8 md:w-10 md:h-10 text-secondary animate-[pulse_2s_ease-in-out_infinite] animate-[spin_10s_linear_reverse_infinite]" />
            </div>
            <div className="flex-1">
              <h3 className="font-headline text-lg md:text-xl font-bold uppercase text-secondary mb-1 md:mb-2">ULTIMATE QUEST REWARD</h3>
              <p className="text-neutral-400 text-xs md:text-sm leading-relaxed max-w-md mx-auto sm:mx-0">Reach Level 20 to unveil a physical quest prize sent directly to your location.</p>
            </div>
            <div className="mt-4 sm:mt-0">
              <button className="bg-neutral-800 px-6 md:px-8 py-2 md:py-3 rounded-full border border-secondary/30 font-headline text-[10px] md:text-xs font-bold uppercase tracking-tighter hover:bg-secondary hover:text-black transition-all">
                Level Up
              </button>
            </div>
          </div>

        </section>

        {/* Footer CTA */}
        <section className="mt-20 flex flex-col items-center gap-8">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="text-center space-y-3 md:space-y-4">
            <h2 className="font-headline text-xl md:text-2xl font-bold uppercase">Hungry for more?</h2>
            <p className="text-neutral-400 font-body text-sm md:text-base">Daily challenges refresh in <span className="text-primary font-label font-bold">04:22:15</span></p>
            <button className="group relative px-8 py-4 md:px-10 md:py-5 bg-primary text-black font-headline font-bold uppercase tracking-widest rounded-xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(204,151,255,0.2)] hover:shadow-[0_0_30px_rgba(204,151,255,0.4)] mt-4">
              <span className="relative z-10 text-xs md:text-sm">HOW TO GET MORE?</span>
              <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
          </div>
        </section>
      </main>

      {/* Editorial Footer */}
      <footer className="bg-neutral-950 border-t border-white/5 py-10 md:py-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-12 gap-6 max-w-7xl mx-auto">
          <div className="font-headline font-extrabold text-neutral-200 uppercase tracking-tighter text-lg md:text-xl italic">
            DATE QUEST
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 font-body text-xs md:text-sm tracking-wide text-center">
            <a className="text-neutral-500 hover:text-pink-400 transition-colors" href="#">Terms of Engagement</a>
            <a className="text-neutral-500 hover:text-pink-400 transition-colors" href="#">Privacy Protocol</a>
            <a className="text-neutral-500 hover:text-pink-400 transition-colors" href="#">Support Quest</a>
          </div>
          <div className="text-neutral-500 font-body text-[10px] md:text-xs uppercase tracking-widest text-center">
            © 2024 DATE QUEST. LEVEL UP YOUR LOVE.
          </div>
        </div>
      </footer>

      {/* Achievement Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={() => setModalOpen(false)} />
          <div className="relative w-full max-w-lg rounded-[2rem] bg-neutral-900/80 backdrop-blur-2xl border border-white/10 p-8 md:p-10 flex flex-col items-center text-center shadow-[0_0_50px_rgba(168,85,247,0.3)] animate-in zoom-in-95 duration-300">
            <button 
              className="absolute top-6 right-6 text-neutral-500 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-2 rounded-full" 
              onClick={() => setModalOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center mb-6 md:mb-8 shadow-[0_0_30px_rgba(168,85,247,0.4)]">
              {modalData.icon === 'explosion' ? (
                <Bomb className="w-10 h-10 md:w-12 md:h-12 text-primary" />
              ) : (
                <HelpCircle className="w-10 h-10 md:w-12 md:h-12 text-primary" />
              )}
            </div>
            <p className="font-label text-primary uppercase tracking-[0.2em] md:tracking-[0.3em] mb-2 text-[10px] md:text-xs font-bold">Mission Accomplished</p>
            <h2 className="font-headline text-2xl md:text-3xl font-black uppercase tracking-tight text-white mb-4 leading-none">{modalData.title}</h2>
            <p className="text-neutral-400 mb-8 md:mb-10 font-body text-sm md:text-base leading-relaxed max-w-sm">{modalData.desc}</p>
            <button className="w-full py-4 rounded-xl md:rounded-2xl bg-gradient-to-r from-pink-400 to-pink-600 text-white font-headline font-bold uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_20px_rgba(244,114,182,0.4)] text-[10px] md:text-xs">
              Share to Stories
            </button>
          </div>
        </div>
      )}

      {/* Hint Tooltip */}
      {showTooltip && (
        <div 
          className="fixed z-[100] pointer-events-none animate-in slide-in-from-bottom-2 fade-in duration-200"
          style={{ left: tooltipPos.x, top: tooltipPos.y, transform: 'translate(-50%, 0)' }}
        >
          <div className="bg-neutral-800 border border-white/10 p-4 rounded-xl shadow-2xl backdrop-blur-xl max-w-xs sm:max-w-sm w-max mx-4 text-center">
            <p className="font-body text-xs md:text-sm text-white leading-relaxed">{tooltipText}</p>
          </div>
        </div>
      )}

    </div>
  );
}
