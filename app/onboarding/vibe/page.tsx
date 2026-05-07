"use client";
import { useState } from "react";
import { Headphones, Zap, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { NeonButton } from "@/components/ui/NeonButton";
import { cn } from "@/lib/utils";

export default function VibeCheckPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<"introvert" | "extrovert" | null>(null);

  const handleNext = () => {
    if (selectedRole) {
      router.push("/onboarding/squad");
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-6 overflow-x-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div 
          className={cn(
            "absolute top-[20%] left-[10%] w-64 h-64 blur-[100px] rounded-full transition-all duration-1000",
            selectedRole === "introvert" ? "scale-150 bg-primary/20" : "bg-primary/5"
          )} 
        />
        <div 
          className={cn(
            "absolute bottom-[20%] right-[10%] w-96 h-96 blur-[120px] rounded-full transition-all duration-1000",
            selectedRole === "extrovert" ? "scale-150 bg-secondary/20" : "bg-secondary/5"
          )} 
        />
      </div>

      {/* Progress Header */}
      <header className="fixed top-24 md:top-28 left-0 w-full z-40 px-6">
        <div className="max-w-xl mx-auto space-y-6">
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full w-2/3 bg-gradient-to-r from-primary to-secondary shadow-[0_0_10px_rgba(204,151,255,0.5)]" />
          </div>
          <div className="flex justify-between items-center">
            <button 
              onClick={() => router.back()}
              className="text-neutral-400 hover:text-primary transition-colors flex items-center gap-2 font-label text-sm uppercase tracking-widest"
            >
              <ArrowLeft className="w-5 h-5" />
              Назад
            </button>
            <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10">
              <span className="font-label text-[10px] text-primary font-bold uppercase tracking-widest">QUEST LVL 02</span>
            </div>
          </div>
        </div>
      </header>

      {/* Title Section */}
      <div className="text-center mb-12 max-w-2xl relative z-10 mt-10">
        <h1 className="font-headline font-black text-4xl md:text-5xl uppercase tracking-tighter mb-4 text-white">
          КТО ТЫ В КОМАНДЕ?
        </h1>
        <p className="text-neutral-400 text-lg max-w-md mx-auto">
          Твой стиль взаимодействия определяет, какой квест тебе подходит лучше всего.
        </p>
      </div>

      {/* Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl relative z-10">
        {/* Introvert Card */}
        <div 
          onClick={() => setSelectedRole("introvert")}
          className={cn(
            "bg-black/40 backdrop-blur-xl group p-8 rounded-2xl cursor-pointer transition-all duration-300 transform border hover:border-primary",
            selectedRole === "introvert" 
              ? "border-primary shadow-[0_0_30px_rgba(204,151,255,0.2)] -translate-y-2 scale-[1.02]" 
              : "border-white/10 hover:-translate-y-1"
          )}
        >
          <div className="mb-8 relative flex items-center justify-between">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary transition-transform group-hover:scale-110 duration-500">
              <Headphones className="w-8 h-8" />
            </div>
            {selectedRole === "introvert" && (
              <div className="w-4 h-4 bg-primary rounded-full animate-pulse shadow-[0_0_15px_rgba(204,151,255,0.8)]" />
            )}
          </div>
          <h2 className="font-headline font-bold text-2xl mb-3 uppercase tracking-tight text-primary">ИНТРОВЕРТ</h2>
          <p className="text-neutral-400 leading-relaxed mb-8 font-medium">
            Слушаю, наблюдаю, действую осторожно. Предпочитаю глубокие разговоры и спокойную атмосферу.
          </p>
        </div>

        {/* Extrovert Card */}
        <div 
          onClick={() => setSelectedRole("extrovert")}
          className={cn(
            "bg-black/40 backdrop-blur-xl group p-8 rounded-2xl cursor-pointer transition-all duration-300 transform border hover:border-secondary",
            selectedRole === "extrovert" 
              ? "border-secondary shadow-[0_0_30px_rgba(246,115,183,0.2)] -translate-y-2 scale-[1.02]" 
              : "border-white/10 hover:-translate-y-1"
          )}
        >
          <div className="mb-8 relative flex items-center justify-between">
            <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary transition-transform group-hover:scale-110 duration-500">
              <Zap className="w-8 h-8" />
            </div>
            {selectedRole === "extrovert" && (
              <div className="w-4 h-4 bg-secondary rounded-full animate-pulse shadow-[0_0_15px_rgba(246,115,183,0.8)]" />
            )}
          </div>
          <h2 className="font-headline font-bold text-2xl mb-3 uppercase tracking-tight text-secondary">ЭКСТРАВЕРТ</h2>
          <p className="text-neutral-400 leading-relaxed mb-8 font-medium">
            Заряжаю толпу, инициирую хаос. Люблю быть в центре внимания и искать приключения.
          </p>
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-16 w-full max-w-md flex flex-col gap-4 relative z-10">
        <NeonButton 
          variant={selectedRole === "extrovert" ? "secondary" : "primary"} 
          onClick={handleNext}
          disabled={!selectedRole}
          className={cn(
            "w-full transition-all duration-300",
            !selectedRole && "opacity-50 cursor-not-allowed grayscale"
          )}
        >
          Подтвердить выбор
        </NeonButton>
        <p className="text-center text-neutral-500 text-[10px] uppercase tracking-widest">
          Шаг 2 из 5 • Vibe Check
        </p>
      </div>
    </div>
  );
}
