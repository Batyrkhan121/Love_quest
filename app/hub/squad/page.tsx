"use client";
import React from "react";
import Link from "next/link";
import { PlusCircle, Flame, Rocket, Users, Share2, BookOpen, ChevronRight, Zap } from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { EnhancedProfileBanner } from "@/components/ui/EnhancedProfileBanner";
import { cn } from "@/lib/utils";

export default function SquadHubPage() {
  return (
    <div className="flex-1 w-full flex flex-col pt-32 pb-32 px-6 overflow-x-hidden relative min-h-screen">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-[10%] left-[5%] w-[800px] h-[800px] bg-primary/10 rounded-full blur-[160px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-[700px] h-[700px] bg-secondary/10 rounded-full blur-[140px] animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <main className="w-full max-w-[1400px] mx-auto space-y-16 z-10">
        <EnhancedProfileBanner />
        
        {/* Pulse Section: Live Stories */}
        <section className="w-full">
          <div className="flex items-center gap-6 overflow-x-auto pb-4 scrollbar-hide">
            {/* Add Story */}
            <div className="flex flex-col items-center gap-3 shrink-0 cursor-pointer group">
              <div className="relative w-20 h-20 rounded-full p-[2px] bg-white/10 group-hover:bg-primary transition-colors">
                <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                  <PlusCircle className="text-primary w-8 h-8" />
                </div>
              </div>
              <span className="font-headline text-[10px] font-bold text-neutral-500 group-hover:text-primary transition-colors uppercase">ADD LOG</span>
            </div>

            {/* Stories */}
            {[
              { name: "ALICE & BOB", src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDR2AixklVWqxFtct_LBO8JT1_jka6gyzJYZ0dm4bO40RrEhHpsh6CSlgamDsYCB8dOybVytkbBjh0INHHfpMtVC1T-iGWIFIXqtqvpcLiZTR9ap8xKNtoeeiNR81onBPJBssLXjVMpNUkj4rOYutLcJML1LqHX9MpUaHsqWxR9JDj5Vc5aTMyKHlIRIdpxvyjGQMfVuCEANpAj4qCcVllWkIaJF082-jXzUlKF_SZODtN0Sb_7mX-DBYrkO__Pf-8Z72jSc3UaFTsh" },
              { name: "KIRA & NEO", src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXCJqN-DBWybkblbxduBt9zD5w_ohaGca9cEM1-IX6DczgWLoJGbS5vhrB93UX5bDQCoSty5d-GHZENNj9qlB70ecv4HGXDez3zyzdHjerlS7Ruei3X5ISsMeosXY7eSfLTVDTyuxFOzOtiPCewofJFMqbf3LaLt7D9lLF-ziebpzjOnvtjl0ao9vkayjyty--7Npc_QOmd8v0_K1CY-HTLNU6uH5D6lYuyveO-NTrrob0-vUkoXm6h-yM_eszutamM9O3_Wdd9sWk" },
              { name: "LUNA & SOL", src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAT8Br0nz-I2lhzySUoNVoKCNqXvZvFXFfLibZgqhOGDgdvJkFGJRnLA1hUx2IYvTtm86ZLyriLisp-hg87JKaFv7lI-Ldm--yQvl_IcllMna0vMUbe4eer5wXFnX_EX6FBq6BadtFr8IWYPSGXemjArDwXN_0SGxF00dK7NVpDOQE8k3Ik-4BoFivF2zY7GHUs2R9xgux-oGtMJiMWT3FmV4y-b6_lpXC-64mlW-16J6FVJsldeY4qZxos6rgIVoKzFtauiMGGVvHO" }
            ].map((story, i) => (
              <div key={i} className="flex flex-col items-center gap-3 shrink-0 cursor-pointer group">
                <div className="w-20 h-20 rounded-full p-[3px] bg-gradient-to-tr from-primary via-secondary to-primary animate-[spin_4s_linear_infinite]">
                  <div className="w-full h-full bg-black rounded-full p-[2px] animate-[spin_4s_linear_infinite_reverse]">
                    <img src={story.src} alt={story.name} className="w-full h-full rounded-full object-cover" />
                  </div>
                </div>
                <span className="font-headline text-[10px] font-bold text-neutral-300 uppercase">{story.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Hero: The Power Couple Connection */}
        <section className="flex flex-col items-center text-center">
          <div className="relative flex justify-center items-center gap-16 md:gap-32 mb-12 w-full max-w-3xl">
            {/* User 1 (Lisa) */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/50 to-transparent rounded-full blur-2xl opacity-40 group-hover:opacity-100 transition duration-1000" />
              <div className="relative w-32 h-32 md:w-56 md:h-56 rounded-full border-[6px] border-primary/20 p-2 bg-black/50 overflow-hidden ring-1 ring-primary/50">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4AeH9-j6jnKtArxsrzAF1pzTqfWpGUenBEJeXjdO0xTKLSlJGMd8mdO31q4ri3NYbzqPEBh2eBj2DT3lFSk5N_rmq2I6xJQkaOq115w5Sc-6v639KlwdvdhZNDwcL-ZJ3kZ2tXZy3Kpy-TOXdz7NSzKQBsO6UFfORH98f_TLOL4VGYwSamWldlK_VWQ-4FYy65pHHki5Cgz2B9yRdDCM-z3DAA-eJIwDvqb29pc0e48sAX3M5bzYaXUX6GeHw99r0PA19zAwvPq1M" 
                  alt="Lisa" 
                  className="w-full h-full rounded-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-primary px-4 py-1 rounded-full text-[10px] font-headline font-black text-black">ЛИЗА</div>
              
              {/* Online status */}
              <div className="absolute -top-4 -right-8 md:-right-4 flex flex-col items-center gap-2">
                <div className="bg-neutral-900 border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-2 shadow-2xl">
                  <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80] animate-pulse" />
                  <span className="font-headline text-[9px] font-bold text-green-400 uppercase tracking-wider">Lisa is Online</span>
                </div>
              </div>
            </div>

            {/* Heartbeat SVG */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
              <svg className="w-[150px] md:w-[350px]" height="120" viewBox="0 0 300 120" fill="none">
                <path 
                  d="M0 60 H80 L95 20 L115 100 L135 60 H155 L170 30 L185 90 L205 60 H300" 
                  stroke="url(#desktop_gradient)" 
                  strokeWidth="5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  className="drop-shadow-[0_0_12px_#f673b7]"
                  strokeDasharray="1000"
                  strokeDashoffset="0"
                />
                <defs>
                  <linearGradient id="desktop_gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#cc97ff" />
                    <stop offset="50%" stopColor="#f673b7" />
                    <stop offset="100%" stopColor="#cc97ff" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* User 2 (Mark) */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-tl from-secondary/50 to-transparent rounded-full blur-2xl opacity-40 group-hover:opacity-100 transition duration-1000" />
              <div className="relative w-32 h-32 md:w-56 md:h-56 rounded-full border-[6px] border-secondary/20 p-2 bg-black/50 overflow-hidden ring-1 ring-secondary/50">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDR2AixklVWqxFtct_LBO8JT1_jka6gyzJYZ0dm4bO40RrEhHpsh6CSlgamDsYCB8dOybVytkbBjh0INHHfpMtVC1T-iGWIFIXqtqvpcLiZTR9ap8xKNtoeeiNR81onBPJBssLXjVMpNUkj4rOYutLcJML1LqHX9MpUaHsqWxR9JDj5Vc5aTMyKHlIRIdpxvyjGQMfVuCEANpAj4qCcVllWkIaJF082-jXzUlKF_SZODtN0Sb_7mX-DBYrkO__Pf-8Z72jSc3UaFTsh" 
                  alt="Mark" 
                  className="w-full h-full rounded-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-secondary px-4 py-1 rounded-full text-[10px] font-headline font-black text-black">МАРК</div>
            </div>
          </div>

          <h1 className="font-headline font-black text-4xl md:text-7xl tracking-tighter uppercase mb-4 bg-gradient-to-b from-white to-neutral-400 bg-clip-text text-transparent">
            TEAM: ЛИЗА + МАРК
          </h1>
          <div className="flex flex-col items-center gap-8">
            <p className="font-headline font-bold text-secondary text-sm md:text-xl tracking-[0.3em] uppercase opacity-80">
              В ПОИСКЕ ПРИКЛЮЧЕНИЙ ДЛЯ ЧЕТВЕРЫХ
            </p>
            <NeonButton variant="primary" className="px-8 py-4 text-xs">
              START QUEST WITH LISA <Zap className="w-4 h-4 ml-2 inline" />
            </NeonButton>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <BentoCard className="p-10 flex flex-col justify-between min-h-[220px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-30 transition-all group-hover:scale-110">
              <Zap className="w-32 h-32 text-primary" />
            </div>
            <div className="relative z-10">
              <span className="font-headline text-[11px] text-primary font-bold uppercase tracking-[0.4em] mb-3 block">CUMULATIVE PROGRESS</span>
              <h3 className="font-headline text-4xl font-black text-white">🔥 12 500 <span className="text-sm text-primary/60 font-medium">XP</span></h3>
            </div>
            <div className="mt-8 relative z-10">
              <div className="flex justify-between items-end mb-3">
                <span className="font-headline text-[10px] font-bold text-neutral-400 tracking-widest">LEVEL 12: КИБЕР-ДУЭТ</span>
                <span className="font-headline text-[10px] font-black text-primary">85% COMPLETE</span>
              </div>
              <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <div className="h-full bg-gradient-to-r from-primary/50 to-primary w-[85%] rounded-full shadow-[0_0_20px_rgba(204,151,255,0.4)]" />
              </div>
            </div>
          </BentoCard>

          <BentoCard className="p-10 flex flex-col justify-center items-center text-center gap-6 group">
            <div className="w-20 h-20 rounded-3xl bg-secondary/10 flex items-center justify-center text-secondary mb-2 ring-1 ring-secondary/30 group-hover:scale-110 transition-all duration-500">
              <Rocket className="w-10 h-10" />
            </div>
            <div>
              <h3 className="font-headline text-3xl font-black mb-1 text-white">28 КВЕСТОВ</h3>
              <p className="font-body text-base text-neutral-400">7 Групповых рейдов (Squads)</p>
            </div>
          </BentoCard>

          <BentoCard className="p-10 flex flex-col justify-between group">
            <div className="flex justify-between items-start">
              <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500 ring-1 ring-red-500/20">
                <Flame className="w-6 h-6 fill-red-500" />
              </div>
              <div className="bg-primary/20 text-primary px-3 py-1 rounded-full font-headline text-[10px] font-black tracking-widest">+15% BOOST</div>
            </div>
            <div className="mt-6">
              <h3 className="font-headline text-2xl font-black leading-tight text-white uppercase">СТРИК ВСТРЕЧ:<br/>3 НЕДЕЛИ</h3>
              <p className="font-body text-sm text-neutral-400 mt-3">Держите ритм, вы на пике формы!</p>
            </div>
          </BentoCard>
        </section>

        {/* Mode Selectors */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <BentoCard className="md:col-span-8 group relative overflow-hidden p-12 text-left hover:border-primary/60 transition-all duration-700 md:h-[320px] flex flex-col justify-between">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/5 rounded-full blur-[100px] group-hover:bg-primary/10 transition-all duration-700" />
            <div className="relative z-10">
              <div className="flex items-center gap-6 mb-8">
                <div className="p-4 rounded-2xl bg-primary/10 text-primary">
                  <Users className="w-14 h-14" />
                </div>
              </div>
              <h2 className="font-headline text-3xl md:text-4xl font-black mb-4 tracking-tight text-white">НАЙТИ ДРУГУЮ ПАРУ (2+2)</h2>
              <p className="font-body text-xl text-neutral-400 max-w-xl">
                Умный мэтчинг для идеального двойного свидания. Алгоритм подберет пару со схожим вайбом и интересами.
              </p>
            </div>
            <div className="relative z-10 flex items-center gap-4 text-primary font-headline font-bold text-xs tracking-widest opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 mt-8 md:mt-0">
              ЗАПУСТИТЬ ПОИСК <ChevronRight className="w-4 h-4" />
            </div>
          </BentoCard>

          <BentoCard glowColor="secondary" className="md:col-span-4 group relative overflow-hidden p-12 text-left hover:border-secondary/60 transition-all duration-700 md:h-[320px] flex flex-col justify-between">
            <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-secondary/5 rounded-full blur-[80px] group-hover:bg-secondary/10 transition-all duration-700" />
            <div className="relative z-10">
              <div className="w-20 h-20 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-8">
                <Share2 className="w-10 h-10" />
              </div>
              <h2 className="font-headline text-2xl font-black mb-4 leading-tight text-white">ВОРВАТЬСЯ В ТУСОВКУ (SQUAD)</h2>
              <p className="font-body text-base text-neutral-400">Групповые ивенты от 6 человек. Закрытые вечеринки, квесты в реальности и ночные рейды.</p>
            </div>
            <div className="relative z-10 flex items-center gap-4 text-secondary font-headline font-bold text-xs tracking-widest opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 mt-8 md:mt-0">
              СМОТРЕТЬ ИВЕНТЫ <ChevronRight className="w-4 h-4" />
            </div>
          </BentoCard>
        </section>

        {/* Memory Log Section */}
        <section className="pb-32">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-12">
            <div>
              <span className="font-headline text-xs text-primary font-bold uppercase tracking-[0.5em] mb-2 block">PERSONAL ARCHIVE</span>
              <h2 className="font-headline text-3xl md:text-4xl font-black uppercase tracking-tight text-white">MEMORY LOG</h2>
            </div>
            <button className="group flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-3 rounded-full font-headline text-[11px] font-black tracking-widest text-neutral-300 hover:text-white hover:border-primary transition-all">
              VIEW ARCHIVE <BookOpen className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { type: "SQUAD 2x2", title: "NEON NIGHTS ROOFTOP", date: "14.05.2024", color: "primary", src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXCJqN-DBWybkblbxduBt9zD5w_ohaGca9cEM1-IX6DczgWLoJGbS5vhrB93UX5bDQCoSty5d-GHZENNj9qlB70ecv4HGXDez3zyzdHjerlS7Ruei3X5ISsMeosXY7eSfLTVDTyuxFOzOtiPCewofJFMqbf3LaLt7D9lLF-ziebpzjOnvtjl0ao9vkayjyty--7Npc_QOmd8v0_K1CY-HTLNU6uH5D6lYuyveO-NTrrob0-vUkoXm6h-yM_eszutamM9O3_Wdd9sWk" },
              { type: "MEGA QUEST", title: "SECRET WAREHOUSE RAVE", date: "02.06.2024", color: "secondary", src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAT8Br0nz-I2lhzySUoNVoKCNqXvZvFXFfLibZgqhOGDgdvJkFGJRnLA1hUx2IYvTtm86ZLyriLisp-hg87JKaFv7lI-Ldm--yQvl_IcllMna0vMUbe4eer5wXFnX_EX6FBq6BadtFr8IWYPSGXemjArDwXN_0SGxF00dK7NVpDOQE8k3Ik-4BoFivF2zY7GHUs2R9xgux-oGtMJiMWT3FmV4y-b6_lpXC-64mlW-16J6FVJsldeY4qZxos6rgIVoKzFtauiMGGVvHO" },
              { type: "SQUAD 2x2", title: "DOWNTOWN SPEAKEASY", date: "18.06.2024", color: "primary", src: "https://lh3.googleusercontent.com/aida-public/AB6AXuB05wNv4FVdzXI91a6vQXRTU1mNgS6yw1C4RmAeYKNe5Mf_qx2BEba4OQu2UtOmLFJEbmn0VM4a6tXcRYjOaVjnLnDw766SJ9j7wT8IXVxChtpsQc2i9NJXerbmMsvyGQgYIYQpr2WmW-DHqMhCPeC8McMpG-Y-SK0z5zix4Ppa-etj6vjfoUStR9OFLrs2SwgdKJFmGJru5Nwk4G5nwk4ej-GTnCBctU49-VxmTO3m220Hb-bXLkjyNwmjGYvN9QepmtV7JxqyGep2" },
              { type: "MEGA QUEST", title: "TECHNO FOREST RITUAL", date: "30.06.2024", color: "secondary", src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1hcdPIX-lVMRWq9ZBdKE_xd8NHM2VNEzbr07pE2bAE0ya7WYWxBafYtraMnRC0IDrnKNDvN9FX4paIn67tlPvwAnedE8dADZG6Cryk_aErsjWT4Yjv3A-gk3CYFT0566PlJJGcGoYnqT0HoRkDLC_7ZXoErdcZ_YTV6WG6cPsP8HxxlLcn_j67i1Xqf0bENJDs0s3Ec07ohRvhYEjZlH8R82_C1ElCh9x9OVNnAV_AEIz9DTCBXCQbCRSCqdvMQveVe1qgOFzFvBP" }
            ].map((log, idx) => (
              <div key={idx} className="relative aspect-[4/5] rounded-lg overflow-hidden group cursor-pointer border border-white/5">
                <img 
                  src={log.src}
                  alt={log.title}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                  <span 
                    className={cn(
                      "text-black text-[9px] font-black px-3 py-1 rounded font-headline mb-3 inline-block uppercase tracking-wider",
                      log.color === "primary" ? "bg-primary" : "bg-secondary"
                    )}
                  >
                    {log.type}
                  </span>
                  <p className="font-headline text-lg font-bold text-white leading-tight">{log.title}</p>
                  <p className="font-body text-xs text-white/50 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">{log.date}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-12 left-0 w-full px-6 md:px-12 flex justify-center z-40 pointer-events-none">
        <button className="pointer-events-auto w-full max-w-lg bg-black/80 backdrop-blur-3xl hover:bg-primary/20 text-primary border border-primary/50 font-headline font-black py-6 rounded-full shadow-[0_20px_60px_-15px_rgba(168,85,247,0.4)] flex items-center justify-center gap-4 active:scale-95 transition-all group overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
          <span className="relative z-10 text-white uppercase">ВОРВАТЬСЯ В ГРУППОВОЙ QUEST</span>
          <Zap className="relative z-10 w-6 h-6 fill-primary" />
        </button>
      </div>

    </div>
  );
}
