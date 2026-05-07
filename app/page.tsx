"use client";
import Link from "next/link";
import { ArrowRight, Sparkles, Trophy, CheckCircle, Star, Diamond, Podcast, Film, Gamepad2, Flame } from "lucide-react";
import { NeonButton } from "@/components/ui/NeonButton";
import { GhostButton } from "@/components/ui/GhostButton";
import { BentoCard } from "@/components/ui/BentoCard";

export default function LandingPage() {
  return (
    <main className="relative z-10 pt-32 lg:pt-48 pb-20 px-6 max-w-7xl mx-auto flex-1">
      {/* Hero Section */}
      <div className="flex flex-col items-center text-center space-y-10">
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-label text-xs tracking-widest uppercase mb-4">
          New Season: Cyber-Romantic
        </div>
        <h1 className="font-headline font-black text-5xl md:text-8xl leading-tight max-w-5xl tracking-tighter uppercase">
          Пора веселиться.<br /> Отправляйся в{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-primary via-secondary to-pink-500 drop-shadow-[0_0_15px_rgba(204,151,255,0.4)]">
            QUEST.
          </span>
        </h1>
        <p className="font-body text-neutral-400 text-lg md:text-xl max-w-2xl leading-relaxed">
          Забудь о скучных свайпах. Мы превратили свидания в ролевую игру, где каждый мэтч — это квест, а каждое сообщение — прокачка навыка.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 items-center">
          <Link href="/auth">
            <NeonButton variant="secondary" className="px-10 py-5 text-lg group">
              Начать приключение <span className="inline-block group-hover:translate-x-1 transition-transform ml-2">⚡</span>
            </NeonButton>
          </Link>
          <Link href="#how-it-works">
            <GhostButton className="px-8 py-5 text-lg">Как это работает?</GhostButton>
          </Link>
        </div>
      </div>

      {/* Hero Graphic (Asymmetric Layout) */}
      <div className="mt-24 grid grid-cols-12 gap-6 h-[500px] md:h-[700px]">
        {/* Main Hero Card */}
        <div className="col-span-12 md:col-span-7 bg-white/5 rounded-3xl overflow-hidden relative group">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgJMDiKOSHucicLVqgJZEMc2F8C4eg0tA6vINDN8fNbwNcC8V3_YVYm9-DCjcDVkeQ3P1xfGd5YtqOawu4UQRUbw9vHIj8rXiyJU4ui9ZT6DgO4kYNvHnOlsF975yJdHhV48XyeLgfK4iZrj2mwxVNsYun05H2Vt6fcNGLKfQO3sD_pScyj-onS71ewfMkCnIKQFH8sLwB6pp6rjIez3YMaDKf8k8XTHxmnA9eP9nM05GUZgGFTvHDysUwBNKXdEuBDm6oSqO4Ri7C" 
            alt="Neon party" 
            className="w-full h-full object-cover filter contrast-125 grayscale-[30%] brightness-90 group-hover:scale-105 transition-transform duration-700" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          <div className="absolute bottom-8 left-8 space-y-2">
            <span className="px-3 py-1 bg-primary text-white font-label text-xs font-bold rounded uppercase">Live Quest: Neon Night</span>
            <h3 className="text-3xl font-headline font-bold text-white">Таинственный бар в центре</h3>
            <p className="text-neutral-300">42 Игрока прямо сейчас</p>
          </div>
        </div>

        {/* Side Bento Cards */}
        <div className="col-span-12 md:col-span-5 grid grid-rows-2 gap-6">
          <BentoCard glowColor="primary">
            <div className="relative z-10 w-full h-full flex flex-col justify-center">
              <Sparkles className="text-primary w-10 h-10 mb-4" />
              <h4 className="text-2xl font-headline font-bold mb-2">Vibe Check</h4>
              <p className="text-neutral-400 font-body">Наши алгоритмы анализируют твои музыкальные вкусы и &quot;грязные&quot; шутки.</p>
            </div>
          </BentoCard>
          
          <BentoCard glowColor="secondary">
            <div className="relative z-10 w-full h-full flex flex-col justify-center">
              <Trophy className="text-secondary w-10 h-10 mb-4" />
              <h4 className="text-2xl font-headline font-bold mb-2">Leaderboard</h4>
              <p className="text-neutral-400 font-body">Зарабатывай очки за лучшие свидания и открывай легендарные локации.</p>
            </div>
          </BentoCard>
        </div>
      </div>

      {/* Chaos Feed Component */}
      <section className="py-32 relative overflow-hidden mt-10">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="font-headline font-black text-4xl md:text-6xl tracking-tighter uppercase">Лента Хаоса</h2>
            <p className="text-primary font-label mt-4 tracking-[0.2em]">RAW FLASH · REAL VIBES · NO FILTERS</p>
          </div>
          <button className="hidden md:flex p-4 rounded-full bg-white/5 hover:bg-primary/20 transition-colors">
            <ArrowRight className="w-8 h-8 text-white" />
          </button>
        </div>

        {/* Raw Flash Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { id: 1, user: "@alex_chaos", vibe: "Industrial Rave", delay: "" },
            { id: 2, user: "@margo_raw", vibe: "Retro Arcade", delay: "mt-8 lg:mt-12" },
            { id: 3, user: "@quest_master", vibe: "Underground Techno", delay: "" },
            { id: 4, user: "@cyber_lover", vibe: "Midnight City", delay: "mt-8 lg:mt-12" }
          ].map((item) => (
            <div key={item.id} className={`aspect-[3/4] rounded-lg overflow-hidden relative group ${item.delay}`}>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgJMDiKOSHucicLVqgJZEMc2F8C4eg0tA6vINDN8fNbwNcC8V3_YVYm9-DCjcDVkeQ3P1xfGd5YtqOawu4UQRUbw9vHIj8rXiyJU4ui9ZT6DgO4kYNvHnOlsF975yJdHhV48XyeLgfK4iZrj2mwxVNsYun05H2Vt6fcNGLKfQO3sD_pScyj-onS71ewfMkCnIKQFH8sLwB6pp6rjIez3YMaDKf8k8XTHxmnA9eP9nM05GUZgGFTvHDysUwBNKXdEuBDm6oSqO4Ri7C" 
                alt="Feed" 
                className="w-full h-full object-cover grayscale-[20%] contrast-150 group-hover:scale-110 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 backdrop-blur-sm">
                <p className="font-headline font-bold text-white text-lg">{item.user}</p>
                <p className="text-white/70 text-sm">Vibe: {item.vibe}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bento Quest Tiers */}
      <section className="py-32">
        <h2 className="font-headline font-black text-4xl mb-16 text-center uppercase tracking-tight">Выбери свой уровень сложности</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Tier 1 */}
          <BentoCard className="flex flex-col items-center text-center space-y-6 hover:-translate-y-2">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
              <Gamepad2 className="text-primary w-10 h-10" />
            </div>
            <h3 className="font-headline font-bold text-2xl uppercase">Нуб</h3>
            <p className="text-neutral-400 font-body">Классические свидания в парках и кофейнях. Минимум риска, максимум комфорта.</p>
            <ul className="text-sm space-y-2 text-left w-full font-body opacity-70">
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary shrink-0" /> 10 Свайпов в день</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary shrink-0" /> Базовый Vibe-Check</li>
            </ul>
            <GhostButton className="w-full mt-auto">Начать путь</GhostButton>
          </BentoCard>

          {/* Tier 2 (Featured) */}
          <BentoCard glowColor="secondary" className="scale-105 z-10 border-2 border-secondary shadow-[0_0_40px_rgba(246,115,183,0.2)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-secondary text-white font-label text-[10px] rounded-full uppercase font-bold tracking-[0.2em] whitespace-nowrap">Most Popular</div>
            <div className="flex flex-col items-center text-center space-y-6 h-full">
              <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center border border-secondary/20 shrink-0">
                <Flame className="text-secondary w-10 h-10" />
              </div>
              <h3 className="font-headline font-bold text-2xl uppercase">Профи</h3>
              <p className="text-neutral-400 font-body">Экстремальные свидания, квесты по городу и доступ в закрытые андеграунд тусовки.</p>
              <ul className="text-sm space-y-2 text-left w-full font-body">
                <li className="flex items-center gap-2"><Star className="w-4 h-4 text-secondary shrink-0" /> Безлимитные мэтчи</li>
                <li className="flex items-center gap-2"><Star className="w-4 h-4 text-secondary shrink-0" /> Продвинутый Vibe-AI</li>
                <li className="flex items-center gap-2"><Star className="w-4 h-4 text-secondary shrink-0" /> Доступ к "Ленте Хаоса"</li>
              </ul>
              <NeonButton variant="secondary" className="w-full mt-auto">Стать профи</NeonButton>
            </div>
          </BentoCard>

          {/* Tier 3 */}
          <BentoCard glowColor="primary" className="flex flex-col items-center text-center space-y-6 hover:-translate-y-2">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
              <Diamond className="text-primary w-10 h-10" />
            </div>
            <h3 className="font-headline font-bold text-2xl uppercase">Легенда</h3>
            <p className="text-neutral-400 font-body">Для тех, кто ищет спутника для захвата мира (или хотя бы города). VIP мероприятия.</p>
            <ul className="text-sm space-y-2 text-left w-full font-body opacity-70">
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary shrink-0" /> Личный куратор квестов</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary shrink-0" /> Верификация по ДНК (шутка)</li>
            </ul>
            <GhostButton className="w-full mt-auto">Вступить в элиту</GhostButton>
          </BentoCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="space-y-4">
            <span className="font-headline font-extrabold text-pink-500 text-2xl uppercase tracking-tighter">Date QUEST</span>
            <p className="text-neutral-500 font-body text-xs max-w-xs mx-auto md:mx-0">Переосмысление романтики через призму геймификации и эстетики сырого цифрового искусства.</p>
          </div>
          <div className="flex justify-center md:justify-start gap-12">
            <div className="space-y-4">
              <h5 className="text-white font-headline text-xs uppercase font-bold tracking-widest">Navigation</h5>
              <ul className="flex flex-col gap-2 font-body text-xs text-neutral-500">
                <li><Link href="/quest/radar" className="hover:text-pink-400 transition-colors">Match</Link></li>
                <li><Link href="/onboarding/vibe" className="hover:text-pink-400 transition-colors">Vibe Check</Link></li>
                <li><Link href="/leaderboard" className="hover:text-pink-400 transition-colors">Leaderboard</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="text-white font-headline text-xs uppercase font-bold tracking-widest">Legal</h5>
              <ul className="flex flex-col gap-2 font-body text-xs text-neutral-500">
                <li><Link href="#" className="hover:text-pink-400 transition-colors">Privacy</Link></li>
                <li><Link href="#" className="hover:text-pink-400 transition-colors">Terms</Link></li>
                <li><Link href="#" className="hover:text-pink-400 transition-colors">API</Link></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-end justify-between gap-6">
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary transition-all opacity-80 hover:opacity-100">
                <Podcast className="w-5 h-5 text-white" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary transition-all opacity-80 hover:opacity-100">
                <Film className="w-5 h-5 text-white" />
              </Link>
            </div>
            <p className="font-body text-xs font-medium tracking-wide text-neutral-500">
              © 2026 Date QUEST. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
