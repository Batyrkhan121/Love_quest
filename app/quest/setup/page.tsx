"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Rocket, Sparkles, AlertTriangle, Zap, Star, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type LevelType = "lite" | "normal" | "hardcore";

const levelsData = {
  lite: {
    left: "0%",
    width: "34%",
    color: "primary",
    title: "LITE MODE",
    desc: "Мягкое начало. Уютные кофейни, прогулки под луной и разговоры по душам. Идеально для первого свидания и тех, кто не любит лишний стресс.",
    bonus: "Casual start, Standard XP",
    cringe: 1,
    chaos: "5%",
    icon: Sparkles,
  },
  normal: {
    left: "33%",
    width: "34%",
    color: "primary",
    title: "NORMAL MODE",
    desc: "Золотая середина. Караоке-баттлы, квесты в реальности и спонтанные поездки. Будет весело, динамично и немного неловко.",
    bonus: "Increased intensity, +25% XP",
    cringe: 3,
    chaos: "40%",
    icon: Rocket,
  },
  hardcore: {
    left: "66%",
    width: "34%",
    color: "error",
    title: "HARDCORE MODE",
    desc: "Тотальный хаос. Никаких правил. Только самые безумные локации и испытания, которые ты будешь вспоминать всю жизнь (или пытаться забыть).",
    bonus: "Extreme chaos, +50% XP",
    cringe: 5,
    chaos: "99%",
    icon: AlertTriangle,
  },
};

export default function QuestSetupPage() {
  const router = useRouter();
  const [level, setLevel] = useState<LevelType>("hardcore");
  const data = levelsData[level];
  const isHardcore = level === "hardcore";

  return (
    <div className={cn(
      "min-h-screen pt-32 pb-20 px-6 flex flex-col items-center justify-center transition-colors duration-1000 overflow-x-hidden relative z-0",
      isHardcore ? "bg-[#100000]" : ""
    )}>
      {/* Background Glitch & Elements */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className={cn(
          "absolute top-0 right-0 w-[800px] h-[800px] blur-[150px] rounded-full transition-colors duration-1000",
          isHardcore ? "bg-red-500/10" : "bg-primary/5"
        )} />
        <div className={cn(
          "absolute bottom-0 left-0 w-[600px] h-[600px] blur-[150px] rounded-full transition-colors duration-1000",
          isHardcore ? "bg-red-600/10" : "bg-secondary/5"
        )} />
      </div>

      <div className="w-full max-w-4xl relative z-10 flex flex-col gap-12 mt-12 md:mt-0">
        {/* Header */}
        <header className="text-center">
          <span className="font-label text-primary font-bold tracking-[0.4em] uppercase text-xs mb-6 block">PRE-MATCH CONFIGURATION</span>
          <h1 className="font-headline font-black text-4xl md:text-6xl lg:text-7xl text-white leading-tight tracking-tighter uppercase mb-2">
            ВЫБЕРИ СВОЙ
          </h1>
          <h1 className={cn(
            "font-headline font-black text-4xl md:text-6xl lg:text-7xl leading-tight tracking-tighter uppercase transition-colors duration-700",
            isHardcore ? "text-red-500 drop-shadow-[0_0_20px_rgba(239,68,68,0.5)]" : "text-primary drop-shadow-[0_0_20px_rgba(204,151,255,0.5)]"
          )}>
            УРОВЕНЬ ХАОСА
          </h1>
        </header>

        {/* Level Slider */}
        <div className="relative h-24 flex items-center justify-between px-4 sm:px-10 mt-8 mb-4">
          <div className="absolute h-1.5 inset-x-0 bg-white/10 rounded-full mx-6 sm:mx-12" />
          
          <div 
            className={cn(
              "absolute h-1.5 rounded-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
              isHardcore ? "bg-gradient-to-r from-pink-500 to-red-500 shadow-[0_0_30px_rgba(239,68,68,0.5)]" : "bg-primary shadow-[0_0_30px_rgba(204,151,255,0.5)]"
            )}
            style={{ left: data.left, width: data.width }}
          >
            <div 
              className={cn(
                "absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full border-[6px] transition-colors duration-700 cursor-pointer",
                isHardcore ? "bg-white border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.8)]" : "bg-white border-primary shadow-[0_0_30px_rgba(204,151,255,0.8)]"
              )}
            />
          </div>

          <div className="w-full flex justify-between z-10 relative">
            {(["lite", "normal", "hardcore"] as LevelType[]).map((lvl) => (
              <div 
                key={lvl} 
                onClick={() => setLevel(lvl)}
                className={cn(
                  "text-center cursor-pointer flex flex-col items-center transition-transform duration-300 w-1/3",
                  level === lvl ? "scale-110 md:scale-125" : "hover:scale-105"
                )}
              >
                <span className={cn(
                  "block font-headline font-bold text-xs md:text-lg transition-colors duration-300 uppercase",
                  level === lvl
                    ? (lvl === "hardcore" ? "text-red-500 drop-shadow-[0_0_12px_rgba(239,68,68,0.6)]" : "text-primary drop-shadow-[0_0_12px_rgba(204,151,255,0.6)]")
                    : "text-neutral-500 hover:text-neutral-300"
                )}>
                  {lvl}
                </span>
                <div className={cn(
                  "w-3 h-3 rounded-full mt-4 transition-colors duration-300",
                  level === lvl
                    ? (lvl === "hardcore" ? "bg-red-500 shadow-[0_0_12px_#ef4444]" : "bg-primary shadow-[0_0_12px_#cc97ff]")
                    : "bg-neutral-700"
                )} />
              </div>
            ))}
          </div>
        </div>

        {/* Chaos Details Box */}
        <div className={cn(
          "bg-black/60 rounded-3xl p-8 md:p-12 border border-white/5 relative overflow-hidden backdrop-blur-xl transition-all duration-700",
          isHardcore && "border-red-500/30"
        )}>
          <div className={cn(
            "absolute top-0 right-0 w-64 h-64 blur-[100px] rounded-full -mr-32 -mt-32 transition-colors duration-700 pointer-events-none",
            isHardcore ? "bg-red-500/20" : "bg-primary/20"
          )} />
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6 relative z-10">
            <div className="flex items-center gap-6">
              <div className={cn(
                "p-5 rounded-[2rem] border transition-colors duration-700",
                isHardcore ? "bg-red-500/10 border-red-500/20" : "bg-primary/10 border-primary/20"
              )}>
                {React.createElement(data.icon, {
                  className: cn("w-10 h-10 transition-colors duration-700", isHardcore ? "text-red-500" : "text-primary")
                })}
              </div>
              <div className="flex flex-col items-start">
                <h3 className={cn(
                  "font-headline font-black text-2xl md:text-4xl tracking-tight uppercase transition-colors duration-700",
                  "text-white"
                )}>{data.title}</h3>
                <span className={cn(
                  "font-label text-[10px] px-3 py-1 rounded-full border uppercase tracking-widest font-bold mt-2",
                  isHardcore ? "bg-red-500/20 text-red-500 border-red-500/30" : "bg-primary/20 text-primary border-primary/30"
                )}>
                  CURRENT CHOICE
                </span>
              </div>
            </div>

            <div className={cn(
              "flex gap-4 p-4 rounded-2xl border items-center w-full md:w-auto",
              isHardcore ? "bg-red-500/10 border-red-500/20" : "bg-primary/10 border-primary/20"
            )}>
              <Zap className={cn("w-6 h-6 shrink-0", isHardcore ? "text-red-500" : "text-primary")} />
              <p className={cn("text-xs md:text-sm font-headline font-black uppercase tracking-tight", isHardcore ? "text-red-400" : "text-primary")}>
                {data.bonus}
              </p>
            </div>
          </div>

          <p className="text-neutral-300 leading-relaxed text-base md:text-xl font-medium max-w-3xl mb-12 relative z-10">
            {data.desc}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex flex-col justify-between">
              <span className="block text-xs font-label text-neutral-500 uppercase tracking-[0.2em] mb-4">Cringe Factor</span>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star 
                    key={i} 
                    className={cn(
                      "w-6 h-6 transition-colors duration-500",
                      isHardcore ? "text-red-500" : "text-primary",
                      i <= data.cringe ? "fill-current opacity-100" : "opacity-20"
                    )} 
                  />
                ))}
              </div>
            </div>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex flex-col justify-between">
              <span className="block text-xs font-label text-neutral-500 uppercase tracking-[0.2em] mb-4">Chaos Probability</span>
              <span className={cn(
                "font-headline font-black text-4xl tracking-tighter transition-colors duration-700",
                isHardcore ? "text-red-500" : "text-primary"
              )}>
                {data.chaos}
              </span>
            </div>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="flex flex-col items-center gap-6 mt-8">
          <button 
            onClick={() => router.push("/quest/radar")}
            className={cn(
              "group relative w-full max-w-xl py-6 rounded-2xl transition-all duration-500 hover:scale-[1.03] active:scale-95 flex items-center justify-center overflow-hidden",
              isHardcore 
                ? "bg-red-500 shadow-[0_0_50px_rgba(239,68,68,0.3)] hover:shadow-[0_0_70px_rgba(239,68,68,0.5)]" 
                : "bg-primary shadow-[0_0_50px_rgba(204,151,255,0.3)] hover:shadow-[0_0_70px_rgba(204,151,255,0.5)]"
            )}
          >
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <span className={cn(
              "relative z-10 font-headline font-black text-xl md:text-2xl tracking-tighter flex items-center gap-4 uppercase",
              isHardcore ? "text-white" : "text-black"
            )}>
              ВОРВАТЬСЯ В QUEST
              <ArrowRight className="w-8 h-8 group-hover:translate-x-3 transition-transform duration-500" />
            </span>
          </button>
          
          <div className="flex flex-col items-center gap-2">
            <p className="text-[10px] sm:text-xs font-label text-neutral-500 uppercase tracking-[0.3em] font-bold">
               Average search time: 2-3 minutes.
            </p>
            <div className="flex gap-2 opacity-50 relative top-1">
              <div className="w-1.5 h-1.5 rounded-full bg-neutral-500 animate-pulse" />
              <div className="w-1.5 h-1.5 rounded-full bg-neutral-500 animate-pulse" style={{ animationDelay: "200ms" }} />
              <div className="w-1.5 h-1.5 rounded-full bg-neutral-500 animate-pulse" style={{ animationDelay: "400ms" }} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
