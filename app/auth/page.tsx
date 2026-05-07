"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Send, ChevronRight, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { supabase } from "@/lib/supabase";

export default function AuthPage() {
  const router = useRouter();
  const [isLoaderActive, setIsLoaderActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Encrypting soul data...");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [authError, setAuthError] = useState("");

  const statuses = [
    "Encrypting soul data...",
    "Bypassing firewalls...",
    "Optimizing match engine...",
    "Initializing squad mode...",
    "Quest-Network ready."
  ];

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setAuthError("Email and password required.");
      return;
    }
    setAuthError("");
    setIsLoaderActive(true);
    setProgress(0);

    try {
      let error = null;
      if (isSignUp) {
        const res = await supabase.auth.signUp({ email, password });
        error = res.error;
      } else {
        const res = await supabase.auth.signInWithPassword({ email, password });
        error = res.error;
      }

      if (error) {
        throw error;
      }
      
      // The loader will handle redirect to /onboarding/identity upon 100% progress
    } catch (err: any) {
      setAuthError(err.message || "Authentication failed.");
      setIsLoaderActive(false);
    }
  };

  useEffect(() => {
    if (!isLoaderActive) return;

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 8;

      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
          router.push("/onboarding/identity");
        }, 500);
      }

      setProgress(currentProgress);
      const statusIndex = Math.floor((currentProgress / 100) * (statuses.length - 1));
      setStatusText(statuses[Math.min(statusIndex, statuses.length - 1)]);
    }, 150);

    return () => clearInterval(interval);
  }, [isLoaderActive, router]);

  return (
    <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">

      {/* Decorative Background specifically for Auth */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20">
          <div className="absolute top-20 left-[15%] w-40 h-40 rounded-full bg-secondary blur-[100px]" />
          <div className="absolute bottom-40 right-[10%] w-64 h-64 rounded-full bg-primary blur-[120px]" />
        </div>
      </div>

      {/* Logo Section */}
      <div className="mb-12 flex flex-col items-center space-y-4">
        <div className="flex items-center space-x-2">
          <span className="font-headline font-black text-3xl md:text-5xl tracking-tighter text-white uppercase">DATE QUEST</span>
          <div className="w-3 h-3 md:w-4 md:h-4 bg-secondary rounded-full shadow-[0_0_15px_#f673b7] animate-pulse glow" />
        </div>
        <div className="h-1 w-24 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
      </div>

      {/* Hero Text */}
      <div className="max-w-2xl text-center mb-16">
        <h1 className="font-headline font-black text-4xl md:text-6xl lg:text-7xl leading-tight tracking-[-0.05em] uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500">
          ТВОЙ ПЕРВЫЙ КВЕСТ НАЧИНАЕТСЯ ЗДЕСЬ.
        </h1>
      </div>

      {/* Auth Bento Group */}
      <div className="w-full max-w-md space-y-6 relative z-10 bg-black/40 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10">
        
        <form onSubmit={handleAuth} className="space-y-6">
          <div>
            <label className="block font-unbounded text-xs uppercase tracking-widest text-cyan-400 mb-3 font-bold flex items-center gap-2">
              <div className="w-2 h-2 rounded bg-cyan-400 animate-pulse" />
              EMAIL ADDRESS
            </label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email..."
              className="w-full bg-black/60 border border-cyan-500/50 rounded-2xl px-6 py-4.5 font-onest text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-400 transition-all shadow-[0_0_15px_rgba(34,211,238,0.1)] focus:shadow-[0_0_30px_rgba(34,211,238,0.25)] text-lg"
              required
            />
          </div>

          <div>
            <label className="block font-unbounded text-xs uppercase tracking-widest text-pink-400 mb-3 font-bold flex items-center gap-2">
              <div className="w-2 h-2 rounded bg-pink-400 animate-pulse" />
              PASSCODE
            </label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-black/60 border border-pink-500/50 rounded-2xl px-6 py-4.5 font-onest text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-400 transition-all shadow-[0_0_15px_rgba(244,114,182,0.1)] focus:shadow-[0_0_30px_rgba(244,114,182,0.25)] text-lg"
              required
            />
          </div>

          {authError && (
            <div className="text-red-400 text-sm font-mono text-center animate-pulse">
              [!] {authError}
            </div>
          )}

          <div className="pt-4 space-y-4">
            <button
              type="submit"
              onClick={() => setIsSignUp(false)}
              className="w-full py-4 rounded-xl bg-primary/20 hover:bg-primary/30 border border-primary text-primary font-unbounded font-black text-sm uppercase tracking-widest transition-all duration-300 shadow-[0_0_20px_rgba(255,0,229,0.2)] hover:shadow-[0_0_30px_rgba(255,0,229,0.4)]"
            >
              INITIALIZE LOGIN ⚡
            </button>
            
            <button
              type="submit"
              onClick={() => setIsSignUp(true)}
              className="w-full py-4 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400 text-cyan-400 font-unbounded font-black text-sm uppercase tracking-widest transition-all duration-300 shadow-[0_0_20px_rgba(34,211,238,0.1)] hover:shadow-[0_0_30px_rgba(34,211,238,0.3)]"
            >
              CREATE NEW IDENTITY
            </button>
          </div>
        </form>

        <div className="pt-8 text-center">
          <p className="font-body text-[10px] md:text-xs text-neutral-500 uppercase tracking-[0.2em] leading-relaxed">
            By entering the arena, you agree to our <br />
            <Link href="#" className="text-primary hover:text-pink-400 underline underline-offset-4 decoration-primary/30 transition-colors">Digital Soul Treaty</Link> &amp; <Link href="#" className="text-primary hover:text-pink-400 underline underline-offset-4 decoration-primary/30 transition-colors">Privacy Protocol</Link>
          </p>
        </div>
      </div>

      {/* Loader Overlay */}
      <AnimatePresence>
        {isLoaderActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center space-y-12 bg-black/95 backdrop-blur-xl"
          >
            <div className="relative w-48 h-48 flex items-center justify-center">
              <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} className="absolute inset-2 border-2 border-secondary/30 rounded-full" />
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="absolute inset-0 border-t-4 border-primary rounded-full" />
              <div className="flex flex-col items-center animate-pulse">
                <Zap className="w-12 h-12 text-primary" />
                <span className="font-headline text-xs font-black mt-2 tracking-tighter text-white">LINKING</span>
              </div>
            </div>

            <div className="w-full max-w-xs space-y-4 px-6">
              <div className="flex flex-col items-center space-y-1 text-center">
                <h3 className="font-mono text-sm text-primary tracking-widest uppercase animate-pulse">Establishing Neural Link</h3>
                <p className="font-mono text-[10px] text-neutral-400 uppercase h-4">{statusText}</p>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-primary via-secondary to-pink-500"
                />
              </div>
              <div className="flex justify-between font-mono text-[9px] text-neutral-500 uppercase tracking-tighter">
                <span>Core: V4.2</span>
                <span>{Math.floor(progress)}%</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
