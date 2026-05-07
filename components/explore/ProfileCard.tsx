"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/lib/supabase';

interface ProfileCardProps {
  id: string;
  name: string;
  age: number;
  university: string;
  badgeColor: "cyan" | "pink" | "yellow";
  interests: string[];
  quote: string;
  imageUrl: string;
  telegramTag: string | null;
}

export function ProfileCard({ id, name, age, university, badgeColor, interests, quote, imageUrl, telegramTag }: ProfileCardProps) {
  const [inviteState, setInviteState] = useState<'idle' | 'sending' | 'sent'>('idle');

  const badgeClasses = {
    cyan: "bg-cyan-500/20 border-cyan-400/50 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.4)]",
    pink: "bg-pink-500/20 border-pink-400/50 text-pink-400 shadow-[0_0_15px_rgba(244,114,182,0.4)]",
    yellow: "bg-yellow-500/20 border-yellow-400/50 text-yellow-500 shadow-[0_0_15px_rgba(250,204,21,0.4)]",
  };

  const handleAction = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (inviteState === 'sent' && telegramTag) {
      window.open(`https://t.me/${telegramTag}`, '_blank');
      return;
    }

    if (inviteState !== 'idle') return;

    setInviteState('sending');
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session?.user) {
        alert("Authentication required. Your neural link is offline.");
        setInviteState('idle');
        return;
      }

      const { error } = await supabase
        .from('invites')
        .insert({
          sender_id: session.user.id,
          receiver_id: id,
          status: 'pending'
        });

      if (error) throw error;
      setInviteState('sent');

    } catch (error) {
      console.error("Matchmaking protocol failure:", error);
      setInviteState('idle');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="group relative rounded-[2rem] overflow-hidden border border-white/10 bg-neutral-900/60 backdrop-blur-xl h-max cursor-pointer transform-gpu hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all duration-500"
    >
      <div className="relative w-full pb-[110%] md:pb-[130%] bg-neutral-800">
        <img 
          src={imageUrl} 
          alt={name} 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent h-1/2 bottom-0 pointer-events-none" />
      </div>

      <div className="absolute inset-0 p-5 md:p-6 pb-[88px] flex flex-col justify-end z-10 pointer-events-none">
        <div className="self-start mb-4">
          <div className={cn("inline-flex items-center px-3 py-1 rounded-full border text-[10px] md:text-xs font-label uppercase font-black tracking-[0.2em] backdrop-blur-md", badgeClasses[badgeColor])}>
            [{university}]
          </div>
        </div>

        <div className="flex items-baseline gap-3 mb-3">
          <h2 className="font-headline text-3xl md:text-4xl font-black uppercase text-white tracking-tighter drop-shadow-xl">{name}</h2>
          <span className="font-headline text-xl md:text-2xl font-bold text-neutral-400">{age}</span>
        </div>

        <div className="flex flex-wrap gap-2.5 mb-5">
          {interests.map((interest, idx) => (
            <span key={idx} className="px-3 py-1.5 bg-neutral-900/60 backdrop-blur-md border border-white/10 rounded-lg text-[10px] md:text-xs text-neutral-200 font-label tracking-widest uppercase font-bold shadow-sm">
              {interest}
            </span>
          ))}
        </div>

        <div className="relative pointer-events-auto">
          <p className="font-body italic text-neutral-300 text-xs md:text-sm pl-4 relative z-10 leading-relaxed max-w-[95%] border-l border-primary/40">
            {quote}
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 pt-8 bg-gradient-to-t from-[#050505] via-[#050505] to-transparent z-20 pointer-events-auto">
        <button 
          onClick={handleAction}
          disabled={inviteState === 'sending'}
          className={cn(
            "w-full flex items-center justify-center gap-2 py-4 backdrop-blur-2xl border rounded-2xl font-headline font-black text-xs md:text-sm uppercase tracking-widest transition-all duration-300",
            inviteState === 'idle' 
              ? "bg-neutral-800/80 border-primary/40 text-primary hover:bg-primary hover:text-black hover:border-transparent group-hover:shadow-[0_0_25px_rgba(255,0,229,0.5)] active:scale-[0.98]"
              : inviteState === 'sending'
              ? "bg-primary/20 border-primary text-primary opacity-70 cursor-wait animate-pulse"
              : "bg-[#229ED9]/20 border-[#229ED9] text-[#229ED9] shadow-[0_0_20px_rgba(34,158,217,0.4)] hover:bg-[#229ED9] hover:text-white"
          )}
        >
          {inviteState === 'idle' && <><Zap className="w-5 h-5" /> SEND INVITE</>}
          {inviteState === 'sending' && <><Zap className="w-5 h-5 animate-spin" /> LINKING...</>}
          {inviteState === 'sent' && <><CheckCircle2 className="w-5 h-5" /> CONTACT ON TELEGRAM</>}
        </button>
      </div>
    </motion.div>
  );
}
