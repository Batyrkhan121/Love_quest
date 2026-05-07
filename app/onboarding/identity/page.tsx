"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Camera, Headphones, Zap, ChevronDown } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

const INTERESTS = ["Anime", "Coffee", "K-Pop", "Tech", "Gym", "Party", "Movies", "Matcha", "Art", "Hackathons"];
const UNIVERSITIES = ["NU", "ENU", "KBTU", "SDU", "AITU", "Other Faction"];

export default function AgentInitializationPage() {
  const router = useRouter();
  
  const [userId, setUserId] = useState<string | null>(null);
  const [codename, setCodename] = useState('');
  const [university, setUniversity] = useState('NU');
  const [vibe, setVibe] = useState<'introvert' | 'extrovert' | null>(null);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [telegramTag, setTelegramTag] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Fetch auth.user.id
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUserId(session.user.id);
      }
    };
    getUser();
  }, []);

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      if (selectedInterests.length < 5) {
        setSelectedInterests([...selectedInterests, interest]);
      }
    }
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      setAvatarPreview(url);
    }
  };

  const handleSubmit = async () => {
    if (!codename || !vibe || selectedInterests.length === 0 || !telegramTag) {
      alert("System Default: Missing core identity modules. Please complete your profile to activate.");
      return;
    }

    setIsLoading(true);

    try {
      // In a real environment, this might be blocked by RLS if userId is null
      // We'll gracefully proceed with upsert but warn if missing
      if (!userId) {
        console.warn("auth.user.id not found. Generating ephemeral ID for demo.");
      }
      
      const targetId = userId || crypto.randomUUID();

      const { error } = await supabase
        .from('profiles')
        .upsert({
          id: targetId,
          codename,
          university,
          vibe_role: vibe, 
          interests: selectedInterests,
          avatar_url: avatarPreview,
          status: 'idle',
          telegram_tag: telegramTag,
        });

      if (error) throw error;
      
      router.push('/hub/solo');
    } catch (error: any) {
      console.error("Initialization Error:", error);
      alert("Failed to activate neural link: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Glitch variants for Framer Motion
  const glitchContainer = {
    hidden: { opacity: 0, scale: 0.9, filter: "blur(15px)" },
    visible: { 
      opacity: 1, 
      scale: 1, 
      filter: "blur(0px)",
      transition: { 
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // easeOutExpo
        staggerChildren: 0.1
      } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(5px)" },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-6 relative overflow-x-hidden pt-24 pb-32">
      
      {/* Background Matrix/Noise */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(168,85,247,0.1),transparent_50%)] pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(244,114,182,0.1),transparent_50%)] pointer-events-none" />
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <motion.div 
        className="max-w-xl w-full relative z-10"
        variants={glitchContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h1 className="font-unbounded text-3xl md:text-5xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 mb-2 cursor-default drop-shadow-[0_0_15px_rgba(244,114,182,0.4)]">
            AGENT INITIALIZATION
          </h1>
          <p className="font-onest text-neutral-400 text-sm md:text-base tracking-wide">Configure your identity matrix for the Date QUEST engine.</p>
        </motion.div>

        <div className="space-y-12">
          
          {/* 1. Avatar Uploader */}
          <motion.div variants={itemVariants} className="flex flex-col items-center justify-center">
            <div className="relative group cursor-pointer mt-4">
              <div className="absolute inset-0 bg-pink-500 rounded-full blur-2xl opacity-40 group-hover:opacity-70 transition-opacity duration-700 animate-[pulse_3s_ease-in-out_infinite]" />
              <label htmlFor="avatar-upload" className="relative w-36 h-36 rounded-full border-2 border-pink-500 bg-[#0a0a0a] flex items-center justify-center shadow-[0_0_40px_rgba(244,114,182,0.5)] overflow-hidden cursor-pointer transition-all duration-300 group-hover:scale-105 active:scale-95 group-hover:border-white">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <Camera className="w-10 h-10 text-pink-500 group-hover:text-white transition-colors duration-300 group-hover:scale-110" />
                )}
              </label>
              <input 
                id="avatar-upload" 
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleAvatarUpload}
              />
            </div>
            <p className="font-unbounded text-[10px] md:text-xs text-pink-400 mt-6 tracking-[0.3em] uppercase font-bold text-center">Upload Visual Data</p>
          </motion.div>

          {/* 2. Identity Inputs */}
          <motion.div variants={itemVariants} className="space-y-8 bg-neutral-900/30 p-6 md:p-8 rounded-[2rem] border border-white/5 backdrop-blur-xl">
            <div>
              <label className="block font-unbounded text-xs uppercase tracking-widest text-cyan-400 mb-3 font-bold flex items-center gap-2">
                <div className="w-2 h-2 rounded bg-cyan-400 animate-pulse" />
                Codename
              </label>
              <input 
                type="text" 
                value={codename}
                onChange={(e) => setCodename(e.target.value)}
                placeholder="Enter your alias..."
                className="w-full bg-black/60 border border-cyan-500/50 rounded-2xl px-6 py-4.5 font-onest text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-400 transition-all shadow-[0_0_15px_rgba(34,211,238,0.1)] focus:shadow-[0_0_30px_rgba(34,211,238,0.25)] text-lg"
              />
            </div>

            <div>
              <label className="block font-unbounded text-xs uppercase tracking-widest text-pink-400 mb-3 font-bold flex items-center gap-2">
                <div className="w-2 h-2 rounded bg-pink-400 animate-pulse" />
                YOUR TELEGRAM @ID
              </label>
              <input 
                type="text" 
                value={telegramTag}
                onChange={(e) => setTelegramTag(e.target.value.replace('@', ''))}
                placeholder="Without @ (e.g. durov)"
                className="w-full bg-black/60 border border-pink-500/50 rounded-2xl px-6 py-4.5 font-onest text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-400 transition-all shadow-[0_0_15px_rgba(244,114,182,0.1)] focus:shadow-[0_0_30px_rgba(244,114,182,0.25)] text-lg"
              />
            </div>

            <div>
              <label className="block font-unbounded text-xs uppercase tracking-widest text-neutral-400 mb-3 font-bold">
                University Faction
              </label>
              <div className="relative group">
                <select 
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="w-full appearance-none bg-white/5 backdrop-blur-3xl border border-white/10 rounded-2xl px-6 py-4.5 font-onest text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition-all cursor-pointer text-lg hover:bg-white/10"
                >
                  {UNIVERSITIES.map(u => (
                    <option key={u} value={u} className="bg-neutral-900 text-white">{u}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none group-hover:text-white transition-colors" />
              </div>
            </div>
          </motion.div>

          {/* 3. Vibe Selection */}
          <motion.div variants={itemVariants}>
            <label className="block font-unbounded text-xs uppercase tracking-widest text-neutral-300 mb-6 font-bold text-center">
              Select Your Core Vibe
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              <div 
                onClick={() => setVibe('introvert')}
                className={`relative p-8 rounded-[2rem] border cursor-pointer transition-all duration-500 overflow-hidden group ${
                  vibe === 'introvert' 
                    ? 'bg-purple-950/60 border-purple-500 shadow-[0_0_40px_rgba(168,85,247,0.4)] scale-[1.02]' 
                    : 'bg-neutral-900/40 border-white/5 hover:border-purple-500/50 hover:bg-purple-900/20'
                }`}
              >
                <div className={`absolute -top-10 -right-10 w-40 h-40 bg-purple-500/20 blur-3xl rounded-full transition-opacity duration-700 ${vibe === 'introvert' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                <Headphones className={`w-10 h-10 mb-5 transition-colors duration-500 ${vibe === 'introvert' ? 'text-purple-400 scale-110' : 'text-neutral-500 group-hover:text-purple-400'}`} />
                <h3 className={`font-unbounded font-black uppercase text-xl md:text-2xl mb-2 transition-colors duration-300 ${vibe === 'introvert' ? 'text-purple-300' : 'text-white group-hover:text-purple-100'}`}>Introvert</h3>
                <p className="font-onest text-sm text-neutral-400 leading-relaxed">Deep discussions, cozy hideouts, strategic energy use.</p>
              </div>

              <div 
                onClick={() => setVibe('extrovert')}
                className={`relative p-8 rounded-[2rem] border cursor-pointer transition-all duration-500 overflow-hidden group ${
                  vibe === 'extrovert' 
                    ? 'bg-pink-950/60 border-pink-500 shadow-[0_0_40px_rgba(244,114,182,0.4)] scale-[1.02]' 
                    : 'bg-neutral-900/40 border-white/5 hover:border-pink-500/50 hover:bg-pink-900/20'
                }`}
              >
                <div className={`absolute -top-10 -right-10 w-40 h-40 bg-pink-500/20 blur-3xl rounded-full transition-opacity duration-700 ${vibe === 'extrovert' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                <Zap className={`w-10 h-10 mb-5 transition-colors duration-500 ${vibe === 'extrovert' ? 'text-pink-400 scale-110' : 'text-neutral-500 group-hover:text-pink-400'}`} />
                <h3 className={`font-unbounded font-black uppercase text-xl md:text-2xl mb-2 transition-colors duration-300 ${vibe === 'extrovert' ? 'text-pink-300' : 'text-white group-hover:text-pink-100'}`}>Extrovert</h3>
                <p className="font-onest text-sm text-neutral-400 leading-relaxed">High voltage, loud places, crowd surfer mentality.</p>
              </div>

            </div>
          </motion.div>

          {/* 4. Interest Matrix */}
          <motion.div variants={itemVariants} className="pt-4">
            <div className="flex justify-between items-end mb-4">
               <label className="font-unbounded text-xs uppercase tracking-widest text-neutral-400 font-bold">
                 Interest Matrix
               </label>
               <span className="font-onest text-xs text-neutral-500">{selectedInterests.length}/5 Selected</span>
            </div>
            <div className="flex flex-wrap gap-2.5 md:gap-3">
              {INTERESTS.map(interest => {
                const isSelected = selectedInterests.includes(interest);
                return (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={`px-5 py-3 rounded-xl font-onest text-sm font-bold tracking-wide transition-all duration-300 flex-grow sm:flex-grow-0 text-center border ${
                      isSelected 
                        ? 'bg-white border-white text-black shadow-[0_0_20px_rgba(255,255,255,0.7)] scale-105' 
                        : 'bg-neutral-900/60 border-white/10 text-neutral-400 hover:bg-white/10 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {interest}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* 5. Submission Button */}
          <motion.div variants={itemVariants} className="pt-8">
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className={`relative w-full py-6 rounded-2xl bg-[#0a0a0a] border border-primary font-unbounded font-black text-sm md:text-base uppercase tracking-[0.2em] transform transition-all duration-300 overflow-hidden group hover:scale-[1.02] active:scale-[0.98] ${
                isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-[0_0_40px_rgba(255,0,229,0.5)]'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/20 to-primary/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_50%_120%,rgba(255,0,229,0.4),transparent)] transition-opacity duration-500" />
              <span className={`relative z-10 flex items-center justify-center gap-3 ${isLoading ? 'text-neutral-500' : 'text-primary group-hover:text-white transition-colors duration-300 drop-shadow-md'}`}>
                <Zap className={`w-5 h-5 md:w-6 md:h-6 ${isLoading ? 'animate-pulse' : 'group-hover:animate-pulse'}`} />
                {isLoading ? 'SYNCING MATRIX...' : 'ACTIVATE NEURAL LINK ⚡'}
              </span>
            </button>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
}
