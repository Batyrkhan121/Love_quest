"use client";
import Link from "next/link";
import { Heart, Bolt, Lock } from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { EnhancedProfileBanner } from "@/components/ui/EnhancedProfileBanner";
import { InviteNotification } from "@/components/hub/InviteNotification";
import { cn } from "@/lib/utils";

export default function SoloHubPage() {
  return (
    <div className="flex-1 w-full flex flex-col pt-32 pb-16 px-6 overflow-x-hidden relative min-h-screen">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-[10%] left-[5%] w-48 h-48 bg-primary/10 blur-[100px] rounded-full" />
        <div className="absolute top-[60%] right-[10%] w-64 h-64 bg-secondary/10 blur-[120px] rounded-full" />
      </div>

      <main className="w-full max-w-[1400px] mx-auto space-y-8 z-10">
        {/* Profile Header */}
        <EnhancedProfileBanner />

        {/* Dynamic Pending Invite Notification */}
        <InviteNotification />

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Stats Box */}
          <BentoCard className="md:col-span-3 flex flex-col justify-between p-8 min-h-[280px]">
            <span className="font-label text-xs font-bold tracking-[0.2em] text-neutral-500 uppercase">Session Analytics</span>
            <div className="space-y-8 mt-6">
              <div>
                <div className="text-4xl font-headline font-black text-primary italic">12,500</div>
                <div className="text-[10px] font-label font-bold text-neutral-400 tracking-widest mt-1">TOTAL XP ACCUMULATED</div>
              </div>
              <div>
                <div className="text-4xl font-headline font-black text-white italic">28</div>
                <div className="text-[10px] font-label font-bold text-neutral-400 tracking-widest mt-1">QUESTS COMPLETED</div>
              </div>
            </div>
          </BentoCard>

          {/* Primary CTA */}
          <BentoCard glowColor="primary" className="md:col-span-6 flex flex-col items-center justify-center gap-6 p-8 text-center border-primary/30">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
            <div className="relative z-10 flex flex-col items-center w-full">
              <div className="flex items-center justify-center gap-4 mb-4">
                <Heart className="w-10 h-10 text-secondary animate-pulse fill-secondary" />
                <h2 className="font-headline font-black text-3xl md:text-4xl tracking-tighter uppercase text-white">Find a Match</h2>
              </div>
              <p className="text-neutral-400 font-body max-w-md mx-auto mb-8">
                Initialize neural sync. Deploy matchmaking protocols to find your designated co-op partner for tonight's campaign.
              </p>
              <Link href="/quest/setup" className="w-full sm:w-auto">
                <NeonButton variant="primary" className="w-full py-6 px-12 text-lg">
                  Start Quest
                </NeonButton>
              </Link>
            </div>
          </BentoCard>

          {/* Side Stack */}
          <div className="md:col-span-3 flex flex-col gap-6">
            <BentoCard className="flex-1 flex flex-col justify-center items-center gap-4 text-center p-6 hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                <Bolt className="text-primary w-6 h-6 fill-primary" />
              </div>
              <div>
                <h3 className="font-headline font-bold text-lg leading-tight uppercase text-white">Squad Raid</h3>
                <p className="text-[10px] text-neutral-500 font-label tracking-widest uppercase mt-1">Multiplayer Live</p>
              </div>
              <button className="w-full bg-white/5 hover:bg-white/10 text-white text-xs font-label font-bold py-3 px-6 rounded-full border border-white/10 transition-colors uppercase tracking-widest mt-2">
                Browse
              </button>
            </BentoCard>

            <BentoCard glowColor="none" className="flex-1 flex flex-col justify-center items-center gap-2 text-center p-6 bg-secondary/5 border-secondary/10 hover:-translate-y-1 transition-transform">
              <Lock className="text-secondary w-8 h-8 mb-1" />
              <div className="font-headline font-bold text-md text-secondary uppercase">Vault Locked</div>
              <p className="text-[9px] font-label font-bold tracking-[0.2em] text-neutral-500 uppercase">LVL 10 Required</p>
            </BentoCard>
          </div>

          {/* Full Width History Log */}
          <BentoCard className="md:col-span-12 p-8 space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-label font-bold text-primary tracking-[0.4em] uppercase">Chronological Data</span>
                <h3 className="font-headline font-black text-2xl tracking-tight text-white">MEMORY LOG</h3>
              </div>
              <button className="text-[10px] font-label font-bold text-neutral-400 hover:text-white tracking-widest uppercase border-b border-transparent hover:border-white transition-all pb-1">
                View Archive
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { type: "MEGA QUEST", title: "CYBERDOME MATCH", date: "24.05.2024", color: "primary", src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvIMqBNLB7Xl11khXeysk0LBJDbN_lwY-00CNNXe_oiUdw14K5Aji4cGs8q4iRo2ah0kZOTVB90i-Ijf0c0N7k_pELh4TUXxlcaFLm298VXkLIk-zMBH4n9wVecNbfKR2bQMdDz_GefAe-FG85qigKrZ4qfbmbH458C7He6YZ0guY1LxmIkMFEXZnikjj_Dw_t2c4IaSAo4tN4_OIugRb5fniMLxs3YVhImc1NQIfSCkYN1aP_CgwUdfktbkqIGs1gmIc3E7egUkZq" },
                { type: "SQUAD RAID", title: "NEON ALLEY PATROL", date: "22.05.2024", color: "secondary", src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVbxZEIkg0yy5o4T_1fbi2FnVRpRu2dQVt78UlRsQY4fFXMaQfy2TAU3orxI9u_z_UkUMV7UeifokeID6NhN9SRk7f57h8VP2SRqaiFgFsJmak2N5KJieUZVVFRcnto8xih-avsl9kHmy2dOTQ_uSHPlQYwIgme3dEyvP9zGtskrsDJJRf1FtdeEv66ZM7_Itn0fObJw2faypGHgWUY_r1L0M8Kzfr_sj9E38e2tJU3PLDLbE6xlB7oqby63hoZ8X0utuerVPq55MD" },
                { type: "SOLO RUN", title: "GLITCH PLAZA", date: "19.05.2024", color: "white", src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGSZrdlGODKFFC8XajdKGhoqtMCj75KjzbwKqXRBQDSxuQCtK_D53wPpf7wcJUZHn0mutAAYmoAujen-O14QwLODmV3hNfMg3F_ekPv7xANAoV5eE08wWW7G0qctsW7MhAmc3SqhftQvq5Q1-T9LafDMFUutjGg-l98zRlF_OKEtR-Iq24o8iZhB_4lcjIWgK0mFiXSyHDpkweozp3dSsoo9ur2tXov1tT7yTJsmz3-2aGeo6EJlKAf8tgVPASAqDEjmfGXGJzTBal" }
              ].map((log, idx) => (
                <div key={idx} className="relative group rounded-lg overflow-hidden border border-white/10 aspect-video">
                  <img 
                    src={log.src}
                    alt={log.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
                  <div className="absolute bottom-5 left-5">
                    <span 
                      className={cn(
                        "text-[9px] font-label font-black px-2 py-0.5 rounded border uppercase tracking-widest mb-2 block w-fit",
                        log.color === "primary" && "bg-primary/20 text-primary border-primary/30",
                        log.color === "secondary" && "bg-secondary/20 text-secondary border-secondary/30",
                        log.color === "white" && "bg-white/10 text-white border-white/20"
                      )}
                    >
                      {log.type}
                    </span>
                    <p className="font-headline font-bold text-base text-white uppercase">{log.title}</p>
                    <p className="text-[10px] text-neutral-400 font-label mt-1">{log.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </BentoCard>
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="mt-20 py-12 border-t border-white/5 text-center relative z-10">
        <p className="font-headline font-black italic text-neutral-800 text-6xl md:text-8xl select-none tracking-tighter opacity-30">DATE QUEST</p>
        <div className="mt-8 flex justify-center gap-8 text-[10px] font-label font-bold tracking-[0.3em] text-neutral-500 uppercase">
          <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
          <Link href="#" className="hover:text-primary transition-colors">Protocols</Link>
          <Link href="#" className="hover:text-primary transition-colors">Support</Link>
        </div>
      </footer>
    </div>
  );
}
