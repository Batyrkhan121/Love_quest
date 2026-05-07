import React from "react";
import Image from "next/image";

export function EnhancedProfileBanner() {
  return (
    <div className="relative w-full rounded-3xl overflow-hidden mb-8 shadow-[0_0_40px_rgba(168,85,247,0.15)] group">
      {/* Taller background gradient section */}
      <div className="h-48 md:h-64 w-full bg-gradient-to-br from-secondary/40 via-primary/20 to-black relative">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        {/* Decorative Grid / Mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors duration-700"></div>
      </div>

      {/* Profile Content Section overlaying the bottom of the gradient */}
      <div className="px-6 md:px-10 pb-8 pt-0 relative z-10 bg-black/40 backdrop-blur-md border border-white/5 border-t-0 rounded-b-3xl flex flex-col items-center sm:items-start sm:flex-row gap-6 -mt-16 md:-mt-24">
        
        {/* Avatar Container */}
        <div className="relative shrink-0">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl p-1 bg-gradient-to-tr from-secondary via-primary to-pink-300 shadow-[0_0_20px_rgba(255,0,229,0.3)] rotate-3 group-hover:rotate-0 transition-transform duration-500">
            <div className="w-full h-full rounded-[22px] overflow-hidden bg-black -rotate-3 group-hover:rotate-0 transition-transform duration-500 relative">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7hAxq5tIt8Yjay2KrUv0su7s29CyajtjU5nm03S2MJbqga--e-yP3xLXL4cV56aZ_jfRx-QOu3Cb9ocjdxwy-Pq6QWvLiCwo4hW42O1sv8_o3kFnKXEe8vHpv-zn7RtwXLWZMGalJLmobLvQEaIEP81pQaO_W46OwdYpwjpl2tihSnEvfiTRcsuTCAjKrRas9OIUTz5O_aXzAKCMTCglrqr6gPPrgB_HT6oju-YsfShDlWzY00bpjVuyyObDRmlgj30R4iEhZY_RH"
                alt="LEO Profile"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
          </div>
          {/* Rank Badge */}
          <div className="absolute -bottom-3 -right-3 bg-black border border-white/10 px-4 py-1.5 rounded-full shadow-xl">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary font-headline font-black text-sm md:text-base tracking-widest italic uppercase">LVL 42</span>
          </div>
        </div>

        {/* Text Details */}
        <div className="flex flex-col items-center sm:items-start mt-4 sm:mt-16 md:mt-24 space-y-2 text-center sm:text-left">
          <h1 className="text-4xl md:text-5xl font-headline font-black tracking-tighter text-white uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
            LEO <span className="text-primary animate-pulse">_</span>
          </h1>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-md bg-secondary/10 border border-secondary/20 text-secondary font-headline font-bold text-[10px] md:text-xs tracking-widest uppercase">
              Cyber-Ronin
            </span>
            <span className="text-neutral-400 font-body text-xs md:text-sm">
              Global Rank: <strong className="text-white">#1,024</strong>
            </span>
          </div>
        </div>
        
        {/* Right side extra stats (optional visual balance) */}
        <div className="hidden lg:flex flex-1 justify-end items-end h-full mt-24 mb-2">
          <div className="flex gap-6 text-right">
            <div>
              <div className="text-neutral-400 font-headline text-[10px] tracking-widest uppercase mb-1">Quests Won</div>
              <div className="text-2xl font-black font-body text-white">128</div>
            </div>
            <div>
              <div className="text-neutral-400 font-headline text-[10px] tracking-widest uppercase mb-1">Pings Sent</div>
              <div className="text-2xl font-black font-body text-white">4.2k</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
