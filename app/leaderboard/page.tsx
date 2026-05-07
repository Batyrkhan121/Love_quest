"use client";
import React, { useState } from "react";
import { Search, MessageCircle, Star, Zap, Globe, Crown, Award, X, Sparkles, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data
const PODIUM = [
  {
    rank: 2,
    name: "Alex_V",
    xp: "12,450 XP",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDN5h_IoD9zvPUiD8laY5bL9iw6k8u8njV2nQGhjkVcQteB6_jkKTYlNsjZFSbpM4CC4JenTW7U03lL8FOMAz9m2fuSgumtrOARM7usEddfvvDumBxOfk23g4wygwFGAweVevx-_Ny7zUS765fXEY_DXKAU1rMlq3oAEUCCPzCp5goGbO5ij6Jj9nKNSp1j2ki6YPSG3wEQQymRHBLvShzvAYNR2L0xS8yvU6bkJZ_kLfaUkdAtXVKBoYYir3EMF4cMjLND6_vFzg0Y",
    color: "zinc-400",
    shadow: "shadow-[0_0_30px_rgba(161,161,170,0.2)]",
    crownColor: "#A1A1AA",
    title: "Elite Strategist",
  },
  {
    rank: 1,
    name: "Luna_Quest",
    xp: "18,920 XP",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0YehBZQklA6a3vglHWKCX3ZaNlDqk6M96AxvMnQ0dzOgbILUr9r_VF_s5N7ZFZ46lPL3KrxWG9ABa0Frm_-XILJf0n9kMrfZEf6qmzYL5-zLUJog4yF6mEFAPRBjRGZIPBmdI97gv6SQ7ywJve5q6skaD_37Nmnu0vi2Fn3c9WJePfbb_oZeoCI-iizuswabPldn_vvVo9UCToOe2pQBXFC2QDIreoEuTbCS5Fb71mXGMPn61aGEgr6MKvxjPXFhrM0wuVTn3WWxA",
    color: "primary",
    shadow: "shadow-[0_0_60px_rgba(204,151,255,0.4)]",
    crownColor: "#FFD700",
    title: "Legendary Pioneer",
  },
  {
    rank: 3,
    name: "Kai_99",
    xp: "11,200 XP",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCpvgaiHtoVLdcIY4-mirCbgAuebttJbr_IAkWj6GFGlzI4BuDfNoE4aKHFimpBAhiIabYN6EaUE4NbUEXlJwZyMtHMhu6GYrb_6KHeV-PSg_3zkS43xWha3JcEScuDQjay0jgPFRB90C4MfUfH3RcFC8lT38I-BrqE2LPr9Git6DcV8ofsB3f4uM-D4iNJ-M_TdQkkRyXNDYTscPWLL6jBsWNweHNm1yzUhN8Fca9GUef3RZQ_-kSXlFNcafK-TEfPtNPP9V405Fj",
    color: "amber-700",
    shadow: "shadow-[0_0_30px_rgba(180,83,9,0.15)]",
    crownColor: "#B45309",
    title: "Rising Star",
  },
];

export default function LeaderboardPage() {
  const [selectedProfile, setSelectedProfile] = useState<typeof PODIUM[0] | null>(null);

  return (
    <div className="bg-[#09090b] text-white selection:bg-primary selection:text-black overflow-x-hidden min-h-screen relative font-body pb-32">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div 
          className="absolute inset-0"
          style={{
            background: `radial-gradient(at 0% 0%, rgba(204, 151, 255, 0.1) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(246, 115, 183, 0.1) 0px, transparent 50%)`
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* Floating Hearts */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <Heart className="absolute text-pink-500 w-8 h-8 animate-[floating-heart_20s_linear_infinite]" style={{ left: '5%', bottom: '-10%', animationDelay: '0s' }} />
        <Heart className="absolute text-pink-500 w-6 h-6 animate-[floating-heart_20s_linear_infinite]" style={{ left: '15%', bottom: '-10%', animationDelay: '12s' }} />
        <Heart className="absolute text-pink-500 w-10 h-10 animate-[floating-heart_20s_linear_infinite]" style={{ left: '45%', bottom: '-10%', animationDelay: '4s' }} />
        <Heart className="absolute text-pink-500 w-7 h-7 animate-[floating-heart_20s_linear_infinite]" style={{ left: '65%', bottom: '-10%', animationDelay: '16s' }} />
        <Heart className="absolute text-pink-500 w-12 h-12 animate-[floating-heart_20s_linear_infinite]" style={{ left: '85%', bottom: '-10%', animationDelay: '8s' }} />
      </div>

      <main className="relative z-10 pt-32 px-6 md:px-8 max-w-[1600px] mx-auto">
        {/* Dashboard Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <h1 className="font-headline font-black text-4xl md:text-5xl lg:text-6xl text-white tracking-tighter mb-4 uppercase">
              The Hall of <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Boldness</span>
            </h1>
            <p className="font-body text-neutral-400 text-lg md:text-xl max-w-2xl leading-relaxed">
              Celebrating the most fearless explorers in the Date Quest universe. Where will you stand in the next reset?
            </p>
          </div>
          <div className="flex flex-col xl:flex-row items-start md:items-center gap-4 w-full md:w-auto overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
            {/* Localization Filter */}
            <div className="bg-white/5 backdrop-blur-md p-1.5 rounded-full border border-white/10 flex gap-1 shrink-0">
              <button className="px-4 py-2 md:px-5 md:py-2.5 rounded-full bg-white/10 text-white font-headline text-[10px] font-black tracking-widest uppercase transition-all hover:bg-white/20">Global</button>
              <button className="px-4 py-2 md:px-5 md:py-2.5 rounded-full text-neutral-500 font-headline text-[10px] font-black tracking-widest uppercase transition-all hover:text-white hover:bg-white/5">Astana</button>
              <button className="px-4 py-2 md:px-5 md:py-2.5 rounded-full text-neutral-500 font-headline text-[10px] font-black tracking-widest uppercase transition-all hover:text-white hover:bg-white/5">My Uni</button>
            </div>
            {/* Categories */}
            <div className="bg-white/5 backdrop-blur-md p-1.5 rounded-full border border-white/10 flex gap-1 shrink-0">
              <button className="flex items-center gap-2 px-6 py-2 md:px-8 md:py-3 rounded-full bg-primary text-black font-headline text-xs md:text-sm font-bold shadow-lg md:shadow-2xl shadow-primary/40 transition-all">
                THE BOLDEST
              </button>
              <button className="flex items-center gap-2 px-6 py-2 md:px-8 md:py-3 rounded-full text-neutral-400 hover:text-white hover:bg-white/5 font-headline text-xs md:text-sm font-bold transition-all">
                PARTY MASTERS
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-start">
          {/* Left: Leaderboard Podium */}
          <section className="xl:col-span-5 flex flex-col items-center">
            <div className="flex items-end justify-center w-full min-h-[300px] md:min-h-[400px]">
              
              {/* Rank 2 */}
              <div className="flex flex-col items-center group flex-1 max-w-[140px] md:max-w-[180px]">
                <div 
                  className="relative mb-4 cursor-pointer" 
                  onClick={() => setSelectedProfile(PODIUM[0])}
                >
                  <div className={cn("w-20 h-20 md:w-32 md:h-32 rounded-full border-4 p-1 bg-black overflow-hidden hover:scale-105 transition-transform duration-300", PODIUM[0].shadow, `border-${PODIUM[0].color}`)}>
                    <img alt="Silver" className="w-full h-full object-cover rounded-full" src={PODIUM[0].image}/>
                  </div>
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                    <Crown className="w-8 h-8 fill-zinc-400 text-zinc-400 drop-shadow-[0_0_12px_rgba(255,215,0,0.4)]" />
                  </div>
                </div>
                <h3 className="font-headline font-bold text-sm md:text-lg text-white text-center break-words max-w-[120px]">{PODIUM[0].name}</h3>
                <p className="font-headline font-black text-neutral-500 text-xs md:text-sm mt-1">{PODIUM[0].xp}</p>
                <div className="mt-4 md:mt-6 w-full h-24 md:h-32 bg-neutral-900/40 rounded-t-2xl border-x border-t border-white/5 flex items-center justify-center">
                  <span className="font-headline font-black text-3xl md:text-4xl text-neutral-700/30">2</span>
                </div>
              </div>

              {/* Rank 1 */}
              <div className="flex flex-col items-center group z-10 flex-1 max-w-[160px] md:max-w-[220px] -mx-4 md:-mx-6">
                <div 
                  className="relative mb-6 cursor-pointer" 
                  onClick={() => setSelectedProfile(PODIUM[1])}
                >
                  <div className={cn("w-28 h-28 md:w-44 md:h-44 rounded-full border-[5px] p-1 bg-black overflow-hidden hover:scale-105 transition-transform duration-300", PODIUM[1].shadow, `border-${PODIUM[1].color}`)}>
                    <img alt="Gold" className="w-full h-full object-cover rounded-full" src={PODIUM[1].image}/>
                  </div>
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                    <Crown className="w-12 h-12 md:w-16 md:h-16 fill-yellow-400 text-yellow-400 drop-shadow-[0_0_12px_rgba(255,215,0,0.7)]" />
                  </div>
                </div>
                <h3 className="font-headline font-bold text-xl md:text-3xl text-white tracking-tighter text-center break-words max-w-[140px] md:max-w-max">{PODIUM[1].name}</h3>
                <p className="font-headline font-black text-primary text-sm md:text-xl mt-1">{PODIUM[1].xp}</p>
                <div className="mt-6 md:mt-8 w-full h-32 md:h-48 bg-gradient-to-b from-primary/20 to-transparent rounded-t-3xl border-x border-t border-primary/20 flex items-center justify-center">
                  <span className="font-headline font-black text-5xl md:text-8xl text-primary/20">1</span>
                </div>
              </div>

              {/* Rank 3 */}
              <div className="flex flex-col items-center group flex-1 max-w-[140px] md:max-w-[180px]">
                <div 
                  className="relative mb-4 cursor-pointer" 
                  onClick={() => setSelectedProfile(PODIUM[2])}
                >
                  <div className={cn("w-20 h-20 md:w-32 md:h-32 rounded-full border-4 p-1 bg-black overflow-hidden hover:scale-105 transition-transform duration-300", PODIUM[2].shadow, `border-amber-700/80`)}>
                    <img alt="Bronze" className="w-full h-full object-cover rounded-full" src={PODIUM[2].image}/>
                  </div>
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                    <Crown className="w-8 h-8 fill-amber-700 text-amber-700 drop-shadow-[0_0_12px_rgba(180,83,9,0.4)]" />
                  </div>
                </div>
                <h3 className="font-headline font-bold text-sm md:text-lg text-white text-center break-words max-w-[120px]">{PODIUM[2].name}</h3>
                <p className="font-headline font-black text-amber-700/60 text-xs md:text-sm mt-1">{PODIUM[2].xp}</p>
                <div className="mt-4 md:mt-6 w-full h-16 md:h-24 bg-neutral-900/40 rounded-t-2xl border-x border-t border-white/5 flex items-center justify-center">
                  <span className="font-headline font-black text-3xl md:text-4xl text-amber-700/20">3</span>
                </div>
              </div>
            </div>

            {/* CTA Below Podium */}
            <div className="mt-12 md:mt-16 w-full max-w-sm md:max-w-md text-center">
              <button className="relative group w-full">
                <div className="absolute inset-0 bg-primary blur-3xl opacity-20 group-hover:opacity-50 transition-all duration-500 animate-pulse" />
                <div className="relative bg-primary text-black w-full py-6 md:py-8 rounded-2xl md:rounded-3xl font-headline font-black text-lg md:text-2xl tracking-tighter shadow-2xl hover:scale-[1.02] transition-all">
                  BURST INTO THE QUEST ⚡
                </div>
              </button>
              <p className="mt-4 md:mt-6 font-body text-neutral-500 text-xs md:text-sm uppercase tracking-[0.2em] font-bold">Reset in: 2d 14h 32m</p>
            </div>
          </section>

          {/* Right: Bento Grid of Stats & Highlights */}
          <section className="xl:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 pb-20 md:pb-0">
            {/* Elite Performance Card */}
            <div className="bg-neutral-900/40 p-8 md:p-10 rounded-3xl border border-white/5 hover:border-primary/20 transition-all duration-500 group relative overflow-hidden h-[300px] md:h-[320px]">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-[80px] group-hover:bg-primary/20 transition-all" />
              <div className="relative h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 md:mb-6">
                    <Star className="text-primary w-6 md:w-8 h-6 md:h-8 fill-primary" />
                    <span className="font-headline font-bold text-neutral-500 text-[10px] md:text-xs tracking-widest uppercase">Weekly Spotlight</span>
                  </div>
                  <h4 className="font-headline font-black text-2xl md:text-3xl mb-2 md:mb-4 text-white uppercase leading-tight">LUNA'S STREAK</h4>
                  <p className="font-body text-neutral-400 text-sm md:text-lg leading-relaxed max-w-[90%] md:max-w-[80%]">Completed 45 bold quests this week with a perfect success rate.</p>
                </div>
                <div className="flex items-center gap-4 md:gap-6 mt-4 md:mt-0">
                  <div className="bg-primary/5 border border-primary/10 px-4 md:px-6 py-2 md:py-3 rounded-xl flex-1 md:flex-none">
                    <span className="block font-headline font-black text-primary text-xl md:text-2xl">45</span>
                    <span className="block text-[10px] uppercase font-black text-primary/50 tracking-widest">Quests</span>
                  </div>
                  <div className="bg-white/5 border border-white/10 px-4 md:px-6 py-2 md:py-3 rounded-xl flex-1 md:flex-none">
                    <span className="block font-headline font-black text-white text-xl md:text-2xl">18.9k</span>
                    <span className="block text-[10px] uppercase font-black text-neutral-600 tracking-widest">Points</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Progress Card */}
            <div className="bg-gradient-to-br from-[#111] to-[#0a0a0a] p-8 md:p-10 rounded-3xl border border-white/5 hover:border-secondary/20 transition-all duration-500 group relative overflow-hidden h-[300px] md:h-[320px]">
              <div className="relative h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4 md:mb-6">
                    <Zap className="text-secondary w-5 md:w-6 h-5 md:h-6 fill-secondary" />
                    <span className="font-headline font-bold text-[10px] md:text-xs text-secondary uppercase tracking-[0.2em]">Next Level</span>
                  </div>
                  <h4 className="font-headline font-black text-2xl md:text-3xl text-white mb-2 md:mb-4 uppercase">DIAMOND HEART</h4>
                  <p className="font-body text-neutral-400 text-sm md:text-lg leading-relaxed max-w-[90%]">Earn 500 more XP to unlock the exclusive profile halo effect.</p>
                </div>
                <div className="w-full mt-4 md:mt-0">
                  <div className="flex justify-between mb-2 md:mb-4 font-headline font-bold text-[10px] md:text-xs text-neutral-500 uppercase">
                    <span>Current: 2,500</span>
                    <span className="text-secondary">Target: 3,000</span>
                  </div>
                  <div className="w-full bg-neutral-800 h-2 md:h-3 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-primary to-secondary h-full w-[70%] group-hover:w-[75%] transition-all duration-1000" />
                  </div>
                </div>
              </div>
            </div>

            {/* Worldwide Reach */}
            <div className="md:col-span-2 bg-neutral-900/40 p-8 md:p-10 rounded-3xl border border-white/5 hover:border-white/10 transition-all duration-500 group flex flex-col lg:flex-row gap-6 md:gap-10 items-center overflow-hidden">
              <div className="flex-1 w-full text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
                  <Globe className="text-neutral-400 w-5 h-5" />
                  <span className="font-headline font-bold text-[10px] md:text-xs text-neutral-500 uppercase tracking-widest">Community Activity</span>
                </div>
                <h4 className="font-headline font-black text-2xl md:text-4xl text-white mb-4 md:mb-6 uppercase tracking-tight">WORLDWIDE REACH</h4>
                <p className="font-body text-neutral-400 text-base md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Join <span className="text-white font-bold">4,289</span> other questors currently competing in "The Neon Night" challenge across 12 cities.
                </p>
                <button className="mt-6 md:mt-8 bg-white text-black px-8 py-3 w-full lg:w-auto md:px-10 md:py-4 rounded-full font-headline font-black text-[10px] md:text-sm hover:bg-primary transition-colors uppercase tracking-widest">
                  Join Global Quest
                </button>
              </div>
              <div className="w-full sm:w-64 max-w-xs aspect-square rounded-[2rem] bg-black/80 border border-white/5 p-6 md:p-8 flex flex-col items-center justify-center relative shrink-0 overflow-hidden group-hover:border-primary/30 transition-colors">
                <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full" />
                <span className="relative block font-headline font-black text-5xl md:text-6xl text-white">#12</span>
                <span className="relative block text-[10px] md:text-xs uppercase font-black text-neutral-500 mt-2 md:mt-4 tracking-[0.3em] text-center">Global Rank</span>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Sticky User Rank Bar */}
      <div className="fixed bottom-0 left-0 w-full z-50 px-4 pb-4 md:px-8 md:pb-8">
        <div className="max-w-[1600px] mx-auto bg-black/90 backdrop-blur-3xl border border-white/10 rounded-2xl p-4 md:p-6 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] flex items-center justify-between gap-4 md:gap-6 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-neutral-800">
            <div className="h-full bg-gradient-to-r from-primary to-secondary w-[85%]" />
          </div>
          <div className="flex items-center gap-3 md:gap-4 flex-1">
            <div className="font-headline font-black text-xl md:text-3xl text-neutral-500 tracking-tighter w-12 md:w-auto shrink-0 leading-none">#114</div>
            <div className="w-10 h-10 md:w-16 md:h-16 rounded-full border-2 border-primary/40 p-0.5 bg-neutral-900 shrink-0">
              <img alt="User" className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0YehBZQklA6a3vglHWKCX3ZaNlDqk6M96AxvMnQ0dzOgbILUr9r_VF_s5N7ZFZ46lPL3KrxWG9ABa0Frm_-XILJf0n9kMrfZEf6qmzYL5-zLUJog4yF6mEFAPRBjRGZIPBmdI97gv6SQ7ywJve5q6skaD_37Nmnu0vi2Fn3c9WJePfbb_oZeoCI-iizuswabPldn_vvVo9UCToOe2pQBXFC2QDIreoEuTbCS5Fb71mXGMPn61aGEgr6MKvxjPXFhrM0wuVTn3WWxA"/>
            </div>
            <div className="min-w-0">
              <h6 className="font-headline font-bold text-white text-sm md:text-lg truncate">Luna_Quest</h6>
              <div className="flex items-center gap-1 md:gap-2">
                <Zap className="text-primary w-3 h-3 md:w-4 md:h-4 fill-primary shrink-0" />
                <span className="text-[9px] md:text-[10px] font-black uppercase text-neutral-400 tracking-widest truncate">8,420 XP</span>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:flex flex-col items-end gap-1 flex-1 max-w-sm ml-4">
            <div className="flex justify-between w-full font-headline font-bold text-[10px] text-neutral-500 uppercase tracking-widest">
              <span>Next Milestone: Top 100</span>
              <span className="text-primary">+1,200 XP to Go</span>
            </div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[65%] shadow-[0_0_15px_rgba(204,151,255,0.5)]" />
            </div>
          </div>
          
          <button className="bg-white text-black px-4 md:px-6 py-2 md:py-3 rounded-xl font-headline font-black text-[10px] md:text-xs uppercase tracking-widest hover:bg-primary transition-colors shrink-0">
            Rank Up
          </button>
        </div>
      </div>

      {/* Mini Profile Overlay */}
      {selectedProfile && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 px-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setSelectedProfile(null)} />
          <div className="relative bg-black/60 backdrop-blur-3xl border border-white/10 w-full max-w-sm rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="absolute top-4 right-4 md:top-6 md:right-6 z-10">
              <button 
                className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                onClick={() => setSelectedProfile(null)}
              >
                <X className="text-white w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>
            <div className="h-32 md:h-40 bg-gradient-to-br from-primary/30 to-secondary/30 relative">
              <div className="absolute -bottom-10 md:-bottom-12 left-1/2 -translate-x-1/2">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-[#111] p-1 bg-black shadow-2xl overflow-hidden">
                  <img alt={selectedProfile.name} className="w-full h-full object-cover rounded-full" src={selectedProfile.image}/>
                </div>
              </div>
            </div>
            <div className="pt-14 pb-8 md:pt-16 md:pb-10 px-6 md:px-8 text-center mt-2">
              <h2 className="font-headline font-black text-2xl md:text-3xl text-white tracking-tighter uppercase mb-1">{selectedProfile.name}</h2>
              <p className={cn("font-headline font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.3em] mb-6 md:mb-8", selectedProfile.color.startsWith('primary') ? 'text-primary' : (selectedProfile.color.startsWith('amber') ? 'text-amber-500' : 'text-zinc-400'))}>
                {selectedProfile.title}
              </p>
              
              <div className="bg-white/5 rounded-2xl p-4 mb-6 md:mb-8 border border-white/5">
                <span className="block text-[9px] md:text-[10px] font-black text-neutral-500 uppercase tracking-widest mb-1">Favorite Cringe Level</span>
                <span className="font-headline font-bold text-base md:text-lg text-secondary uppercase italic">Hardcore</span>
              </div>
              
              <div className="mb-8 md:mb-10">
                <h4 className="font-headline font-black text-[9px] md:text-[10px] text-neutral-500 uppercase tracking-widest mb-4 md:mb-6">Top Achievements</h4>
                <div className="flex justify-center gap-4 md:gap-6">
                  <div className="flex flex-col items-center gap-2 group">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/5 flex items-center justify-center text-yellow-500 border border-yellow-500/20 hover:border-yellow-500 transition-all bg-yellow-500/10">
                      <Award className="w-6 h-6 md:w-8 md:h-8" />
                    </div>
                    <span className="text-[8px] md:text-[9px] font-black text-neutral-400 uppercase tracking-tighter">First Spark</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/5 flex items-center justify-center text-blue-400 border border-blue-400/20 hover:border-blue-400 transition-all bg-blue-400/10">
                      <Sparkles className="w-6 h-6 md:w-8 md:h-8" />
                    </div>
                    <span className="text-[8px] md:text-[9px] font-black text-neutral-400 uppercase tracking-tighter">No Regrets</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/5 flex items-center justify-center text-pink-500 border border-pink-500/20 hover:border-pink-500 transition-all bg-pink-500/10">
                      <Heart className="w-6 h-6 md:w-8 md:h-8 fill-pink-500" />
                    </div>
                    <span className="text-[8px] md:text-[9px] font-black text-neutral-400 uppercase tracking-tighter">Heart Breaker</span>
                  </div>
                </div>
              </div>
              
              <button className="w-full bg-gradient-to-r from-primary to-secondary py-4 md:py-5 rounded-xl md:rounded-2xl font-headline font-black text-black uppercase tracking-widest shadow-[0_0_20px_rgba(204,151,255,0.3)] hover:scale-[1.02] transition-all text-[10px] md:text-sm">
                Challenge {selectedProfile.name.split('_')[0]}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Styled JSX for animations */}
      <style jsx global>{`
        @keyframes floating-heart {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          50% { opacity: 0.4; }
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
      `}</style>
    </div>
  );
}
