"use client";
import { useState } from "react";
import { User, Users, Bolt, Link as LinkIcon, Copy, Info } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { NeonButton } from "@/components/ui/NeonButton";

export default function SquadSetupPage() {
  const router = useRouter();
  const [selectedPath, setSelectedPath] = useState<"single" | "duo" | null>(null);
  const [partnerId, setPartnerId] = useState("QUEST-ID-7721");
  const [isGlitching, setIsGlitching] = useState(false);

  const handleSelect = (path: "single" | "duo") => {
    if (path === "single") {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 600);
    }
    setSelectedPath(path);
  };

  const navigateToHub = () => {
    if (selectedPath === "single") {
      router.push("/hub/solo");
    } else {
      router.push("/hub/squad");
    }
  };

  return (
    <div className={cn(
      "relative min-h-screen flex flex-col items-center pt-32 pb-20 px-6 overflow-x-hidden",
      isGlitching && "animate-pulse"
    )}>
      {/* Backgrounds */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-primary/5 blur-[100px] rounded-full" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-secondary/5 blur-[120px] rounded-full" />
        {isGlitching && (
          <div className="absolute inset-0 bg-white/10 z-50 animate-ping opacity-20 mix-blend-overlay" />
        )}
      </div>

      <main className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center gap-12 mt-12">
        {/* Header */}
        <section className="text-center space-y-6 max-w-3xl">
          <div className="inline-block bg-secondary/10 text-secondary px-6 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] border border-secondary/20">
            Phase 03: Squad Setup
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-headline leading-[1.1] tracking-tighter text-white uppercase">
            ТЫ ИЩЕШЬ ПРИКЛЮЧЕНИЙ <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-pink-500">ОДИН ИЛИ С ПАРОЙ?</span>
          </h1>
          <p className="text-neutral-400 text-lg font-medium max-w-2xl mx-auto opacity-80 leading-relaxed">
            Выберите формат вашего квеста. Одиночный путь или дуэтное испытание в режиме реального времени.
          </p>
        </section>

        {/* Selection Cards */}
        <div className="w-full bg-black/40 backdrop-blur-xl rounded-[3rem] p-8 md:p-12 border border-white/5 shadow-2xl flex flex-col gap-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Single Path */}
            <button 
              onClick={() => handleSelect("single")}
              className={cn(
                "group relative p-10 rounded-3xl transition-all duration-500 flex flex-col items-center gap-8 border",
                selectedPath === "single"
                  ? "border-primary bg-primary/10 shadow-[0_0_30px_rgba(204,151,255,0.2)] -translate-y-2 scale-[1.02]"
                  : "bg-white/5 border-white/5 hover:border-primary/40 hover:bg-primary/5 hover:-translate-y-1"
              )}
            >
              <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center text-primary transition-all duration-500 ease-out">
                <User className="w-10 h-10 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-center">
                <span className="font-headline font-bold text-2xl block mb-2 uppercase tracking-tight text-white">Я ОДИН</span>
                <span className="text-sm text-neutral-400 font-medium">Ready to find a partner, friends</span>
              </div>
            </button>

            {/* Duo Path */}
            <button 
              onClick={() => handleSelect("duo")}
              className={cn(
                "group relative p-10 rounded-3xl transition-all duration-500 flex flex-col items-center gap-8 border",
                selectedPath === "duo"
                  ? "border-secondary bg-secondary/10 shadow-[0_0_30px_rgba(246,115,183,0.2)] -translate-y-2 scale-[1.02]"
                  : "bg-white/5 border-white/5 hover:border-secondary/40 hover:bg-secondary/5 hover:-translate-y-1"
              )}
            >
              <div className="w-20 h-20 rounded-2xl bg-secondary/20 flex items-center justify-center text-secondary transition-all duration-500 ease-out">
                <Users className="w-10 h-10 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-center">
                <span className="font-headline font-bold text-2xl block mb-2 uppercase tracking-tight text-white">НАС ДВОЕ</span>
                <span className="text-sm text-neutral-400 font-medium">Командное приключение</span>
              </div>
            </button>
          </div>

          {/* Conditional Content */}
          <AnimatePresence mode="wait">
            {selectedPath === "single" && (
              <motion.section 
                key="single"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-3xl mx-auto w-full space-y-10 border-t border-white/10 pt-10"
              >
                <button 
                  onClick={navigateToHub}
                  className="w-full group relative overflow-hidden p-8 md:p-14 rounded-3xl bg-black border-2 border-primary/50 transition-all hover:scale-[1.02] active:scale-95 shadow-[0_0_50px_rgba(168,85,247,0.3)] hover:shadow-[0_0_80px_rgba(204,151,255,0.6)] flex flex-col items-center gap-4"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-50" />
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <span className="font-headline font-black text-3xl md:text-5xl text-white tracking-tighter uppercase mb-6 leading-tight drop-shadow-2xl">ВОРВАТЬСЯ</span>
                    <div className="flex items-center gap-4 bg-white/10 px-8 py-3 rounded-full backdrop-blur-md border border-white/20 group-hover:bg-white/20 transition-all">
                      <Bolt className="text-primary group-hover:animate-pulse" />
                      <span className="font-body text-xs font-black text-white uppercase tracking-[0.3em]">ПРИСОЕДИНИТЬСЯ К ОЧЕРЕДИ</span>
                    </div>
                  </div>
                </button>
                <div className="flex items-start gap-4">
                  <Info className="text-primary w-6 h-6 shrink-0 mt-0.5" />
                  <p className="text-sm text-neutral-400 leading-relaxed font-medium">
                    Вы выбираете путь одиночного игрока. Вы сможете присоединиться к открытым квестам, найти новых друзей или случайного партнера для совместных испытаний в будущем.
                  </p>
                </div>
              </motion.section>
            )}

            {selectedPath === "duo" && (
              <motion.section 
                key="duo"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-3xl mx-auto w-full space-y-8 border-t border-white/10 pt-10"
              >
                <div className="flex flex-col gap-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400 px-1">ID Вашего Партнера</label>
                  <div className="relative group">
                    <input 
                      type="text" 
                      value={partnerId}
                      onChange={(e) => setPartnerId(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-2xl py-6 px-8 text-xl font-headline text-white focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                    />
                    <LinkIcon className="absolute right-8 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-secondary transition-colors" />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
                  <NeonButton onClick={navigateToHub} variant="secondary" className="flex-grow w-full py-7 text-xl shadow-[0_0_30px_rgba(246,115,183,0.4)]">
                    START ADVENTURE
                  </NeonButton>
                  <button className="w-full sm:w-auto flex items-center justify-center gap-3 py-7 px-10 bg-white/5 text-white border border-white/10 font-headline font-bold rounded-2xl hover:bg-white/10 active:scale-95 transition-all group">
                    <Copy className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    <span className="uppercase text-xs tracking-[0.2em] whitespace-nowrap">Invite Link</span>
                  </button>
                </div>

                <div className="flex items-start gap-4">
                  <Info className="text-secondary w-6 h-6 shrink-0 mt-0.5" />
                  <p className="text-sm text-neutral-400 leading-relaxed font-medium">
                    Ваш партнер должен иметь активный аккаунт DATE QUEST. После ввода ID вы сможете видеть прогресс друг друга, обмениваться артефактами и проходить специальные парные квесты.
                  </p>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
