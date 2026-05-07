"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Heart, MapPin, CheckCircle2, Send, Upload, AlertOctagon, HelpCircle 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { HeaderHUD } from "@/components/ui/HeaderHUD";

export default function ActiveMissionPage() {
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState(86399); // 23:59:59

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-body relative overflow-x-hidden">
      {/* Background Grid & Hearts floating */}
      <div className="fixed inset-0 bg-[radial-gradient(circle,#494847_1px,transparent_1px)] bg-[size:32px_32px] opacity-20 pointer-events-none" />
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <Heart className="absolute top-[10%] left-[5%] text-pink-500/10 w-24 h-24 animate-[float_10s_ease-in-out_infinite] fill-pink-500/10" />
        <Heart className="absolute top-[70%] left-[90%] text-pink-500/10 w-20 h-20 animate-[float_12s_ease-in-out_infinite_2s] fill-pink-500/10" />
        <Heart className="absolute top-[85%] left-[10%] text-pink-500/10 w-28 h-28 animate-[float_11s_ease-in-out_infinite_4s] fill-pink-500/10" />
        <Heart className="absolute top-[25%] left-[80%] text-pink-500/10 w-16 h-16 animate-[float_9s_ease-in-out_infinite_1s] fill-pink-500/10" />
      </div>

      <main className="relative z-10 pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto flex flex-col gap-12">
        {/* Cinematic Mission Timer Block */}
        <section className="w-full bg-[#1a1919]/70 backdrop-blur-3xl rounded-3xl p-8 md:p-12 flex flex-col items-center justify-center gap-6 border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5" />
          <div className="flex flex-col items-center relative z-10 w-full">
            <span className="font-label text-primary tracking-[0.4em] text-xs md:text-sm uppercase mb-4 font-bold text-center">
              Operation Time Remaining
            </span>
            <h1 className="font-headline text-4xl md:text-6xl lg:text-8xl font-black text-white drop-shadow-[0_0_20px_rgba(204,151,255,0.7)] tracking-tighter text-center">
              MISSION END: {formatTime(timeLeft)}
            </h1>
          </div>
          <div className="w-full max-w-4xl bg-black h-4 rounded-full overflow-hidden mt-6 relative z-10 border border-white/5">
            <div 
              className="h-full bg-gradient-to-r from-purple-600 via-primary to-secondary shadow-[0_0_20px_rgba(204,151,255,0.5)] transition-all duration-1000 ease-linear"
              style={{ width: `${(timeLeft / 86400) * 100}%` }}
            />
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Quest Briefing (Central Large Card) */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="bg-[#1a1919]/70 backdrop-blur-3xl rounded-3xl p-8 md:p-12 flex flex-col gap-10 relative overflow-hidden h-full border border-white/10 group">
              <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/10 blur-[120px] rounded-full group-hover:bg-primary/20 transition-all duration-700" />
              <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full" />
              
              <div className="flex flex-col gap-4 relative z-10">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="bg-primary/20 text-primary text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-primary/30">
                    Active Objective
                  </span>
                  <span className="text-neutral-400 text-sm font-label font-medium uppercase tracking-tighter">
                    Difficulty: Hardcore
                  </span>
                </div>
                <h2 className="font-headline text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-br from-white via-primary to-secondary bg-clip-text text-transparent tracking-tighter mt-4 leading-[1.1]">
                  OBJECTIVE: THE TALL STRANGER
                </h2>
              </div>
              
              <div className="flex flex-col gap-8 relative z-10">
                <p className="font-body text-xl md:text-2xl lg:text-3xl text-neutral-300 leading-relaxed max-w-3xl">
                  Find the tallest man in red in the shopping center and ask him to ask you a riddle. <br className="hidden md:block"/> 
                  <span className="text-white font-bold border-b-2 border-secondary pb-1 inline-block mt-2 md:mt-0">
                    Video confirmation is required!
                  </span>
                </p>
                <div className="inline-flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white/5 self-start px-6 py-4 rounded-xl border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all">
                  <MapPin className="text-secondary w-8 h-8 shrink-0" />
                  <div className="flex flex-col">
                    <span className="font-label text-xs uppercase text-neutral-500 tracking-widest font-bold">Location</span>
                    <span className="font-body text-base md:text-lg font-bold text-white leading-tight">MEGA Silk Way Shopping Center, Food Court</span>
                  </div>
                </div>
              </div>

              {/* Live Map Feed */}
              <div className="relative w-full h-[300px] md:h-[400px] rounded-2xl overflow-hidden border border-white/10 mt-6 shadow-2xl z-10">
                <iframe 
                  className="w-full h-full grayscale contrast-125 opacity-80 hover:opacity-100 transition-opacity duration-500"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2505.54694468571!2d71.40879437688265!3d51.08915444119866!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4245815610815139%3A0x6a05e5d3c8f85f52!2zTUVHQSBTaWxrIFdheQ!5e0!3m2!1sen!2skz!4v1715870000000!5m2!1sen!2skz" 
                  style={{ filter: "invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)", border: 0 }}
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 flex items-center gap-3 bg-black/80 px-4 py-2 rounded-full backdrop-blur-md border border-white/10">
                  <div className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" />
                  <span className="text-[10px] font-label font-black uppercase tracking-[0.2em] text-white">Live Tactical Feed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Squad Bento Card */}
          <div className="lg:col-span-4 flex flex-col h-full items-stretch">
            <div className="bg-[#1a1919]/70 backdrop-blur-3xl rounded-3xl p-8 flex flex-col h-full border border-white/10 group-hover:border-white/20 transition-all duration-500 shadow-xl">
              <div className="flex items-center justify-between mb-8 md:mb-10">
                <h3 className="font-headline text-xl md:text-2xl font-black text-white tracking-tight uppercase">THE SQUAD</h3>
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full border border-white/5">
                  2 / 4 Slots
                </span>
              </div>
              
              <div className="flex flex-col gap-6 flex-grow">
                {/* Member 1 */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all gap-4 sm:gap-0">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1NgjIAWgeq877GG6s2-hiOJETG8V3onyBq8YHVyTTMeWB0wmEG6w0iBHLRRcs2ZIuyQP01Hbjglbxk5xwUaweF_jGqBdppyJxcqJDlwaYai2uAmr_y0OlNkiUMXqrTrX4YTcsVuC6dCInmZu9LqGMANx8JQVQYeKct9HnrrXUuKcN-sMixegUh_oRgUgL8bBmfnQsZM6Cg7qntCsxzZlhrJ_yuAlA7zI_skG9JK2P0jl_3OLmv7aPjOSWLKmbe3fOwx1VtpBI3h2-" 
                        className="w-14 h-14 rounded-full border-2 border-primary/50 object-cover" 
                        alt="Member" 
                      />
                      <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#1a1919]" />
                    </div>
                    <div>
                      <p className="font-black text-base text-white">Luna_Vibe</p>
                      <p className="text-[10px] text-primary font-black uppercase tracking-widest mt-0.5">Role: Extrovert</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-green-400 font-black uppercase tracking-widest border border-green-400/30 px-3 py-1.5 rounded-md bg-green-400/10 w-fit">
                    <CheckCircle2 className="w-4 h-4" />
                    COMPLETED
                  </div>
                </div>

                {/* Member 2 */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all gap-4 sm:gap-0">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBv4gxpc0vBpIXHfVAdkSnfwNpASs0Mh7n_Fbe_Kxb8cyGJD9KtvNmlhG15XS1bv6iVSELmt4yA8uKu4f7beG8ZqZFSYr_S6VlCigrzkiLSMyo41chIK03c4BrgySeB9SdsLSH1SMOQz15TjbwLGaOD9_TYkz0Qrj_A91p4C9e1WbHU7aSznxlUIU0golD9aaQK0egHso0Oxp8vFKVjaDK1UHo98BaytKk_j0sztst8hMiq_xXUYpNJODZohPQ4HN-YwfmT1uaDMZJ" 
                        className="w-14 h-14 rounded-full border-2 border-white/20 object-cover" 
                        alt="Member" 
                      />
                      <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#1a1919]" />
                    </div>
                    <div>
                      <p className="font-black text-base text-white">Zen_Seeker</p>
                      <p className="text-[10px] text-neutral-400 font-black uppercase tracking-widest mt-0.5">Role: Introvert</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-green-400 font-black uppercase tracking-widest border border-green-400/30 px-3 py-1.5 rounded-md bg-green-400/10 w-fit">
                    <CheckCircle2 className="w-4 h-4" />
                    COMPLETED
                  </div>
                </div>
              </div>

              <button className="mt-8 w-full bg-[#0088cc] hover:bg-[#0099e6] text-white py-4 md:py-5 rounded-2xl flex items-center justify-center gap-3 font-black text-sm md:text-base transition-all duration-300 shadow-[0_10px_30px_rgba(0,136,204,0.3)] active:scale-95 group border-t border-white/10">
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                OPEN TELEGRAM CHAT
              </button>
            </div>
          </div>
        </div>

        {/* Action Block */}
        <section className="mt-8 flex flex-col items-center gap-8 w-full max-w-4xl mx-auto">
          <button 
            onClick={() => router.push("/quest/completed")}
            className="w-full bg-secondary hover:bg-pink-400 text-black py-6 md:py-8 rounded-2xl font-headline text-xl md:text-2xl lg:text-3xl font-black tracking-widest transition-all duration-300 active:scale-95 flex items-center justify-center gap-4 md:gap-6 uppercase shadow-[0_20px_50px_rgba(246,115,183,0.3)] hover:shadow-[0_20px_60px_rgba(246,115,183,0.5)] group"
          >
            <Upload className="w-8 h-8 md:w-10 md:h-10 group-hover:-translate-y-2 transition-transform duration-300" strokeWidth={3} />
            SUBMIT REPORT
          </button>
          
          {/* Panic Button */}
          <button 
            onClick={() => router.back()}
            className="flex items-center gap-3 px-6 py-3 md:py-4 rounded-full border border-red-500/30 text-red-500 hover:bg-red-500/10 transition-all duration-300 font-black text-[10px] md:text-xs uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(239,68,68,0.2)] hover:shadow-[0_0_30px_rgba(239,68,68,0.4)] group"
          >
            <AlertOctagon className="w-5 h-5 group-hover:animate-pulse" />
            PANIC / CANCEL QUEST
          </button>
          
          <div className="flex flex-col items-center gap-2 max-w-2xl px-4">
            <p className="text-neutral-500 text-[10px] md:text-xs font-bold text-center opacity-80 tracking-widest uppercase leading-loose">
              BY SUBMITTING YOU CONFIRM ALL MATERIALS ARE ORIGINAL. 
              <br/>
              <span className="text-red-500">FRAUDULENT COMPLETION WILL RESULT IN AN IMMEDIATE RANK RESET.</span>
            </p>
          </div>
        </section>
      </main>

      {/* Contextual FAB */}
      <button className="fixed bottom-6 right-6 md:bottom-12 md:right-12 w-16 h-16 md:w-20 md:h-20 bg-primary rounded-full shadow-[0_15px_40px_rgba(168,85,247,0.5)] flex items-center justify-center text-black group hover:scale-110 active:scale-90 transition-all duration-300 z-50 border-[3px] md:border-4 border-white/20 hover:border-white/40">
        <HelpCircle className="w-8 h-8 md:w-10 md:h-10 fill-primary" />
        <div className="absolute bottom-full right-0 mb-4 md:mb-6 bg-[#262626] text-white text-[10px] md:text-[11px] px-3 md:px-4 py-2 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity font-black tracking-widest uppercase border border-white/10 pointer-events-none drop-shadow-xl">
          GET QUEST HINT
        </div>
      </button>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
      `}</style>
    </div>
  );
}
