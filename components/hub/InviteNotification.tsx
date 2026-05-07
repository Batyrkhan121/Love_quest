"use client";
import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, X, SwatchBook, Crosshair } from 'lucide-react';
import { BentoCard } from '@/components/ui/BentoCard';

export function InviteNotification() {
  const [invite, setInvite] = useState<any>(null);
  const [questData, setQuestData] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'generating' | 'done'>('idle');

  useEffect(() => {
    const fetchInvites = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) return;

      const { data, error } = await supabase
        .from('invites')
        .select('*, sender:profiles!sender_id(*), receiver:profiles!receiver_id(*)')
        .eq('receiver_id', session.user.id)
        .eq('status', 'pending')
        .order('created_at', { ascending: false })
        .limit(1);

      if (data && data.length > 0) {
        setInvite(data[0]);
      }
    };
    fetchInvites();
  }, []);

  const handleDecline = async () => {
    if (!invite) return;
    await supabase.from('invites').update({ status: 'declined' }).eq('id', invite.id);
    setInvite(null);
  };

  const handleAccept = async () => {
    if (!invite) return;
    setStatus('generating');

    try {
      // 1. Update invite status to accepted
      await supabase.from('invites').update({ status: 'accepted' }).eq('id', invite.id);

      // 2. Immediately call AI Quest generator
      const res = await fetch('/api/generate-quest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user1: invite.sender,
          user2: invite.receiver,
          difficulty: "Normal"
        })
      });
      
      const responseData = await res.json();
      if (responseData.success) {
        setQuestData(responseData.quest);
      } else {
        throw new Error(responseData.error);
      }
    } catch (error) {
      console.error("AI Quest Gen Error:", error);
      setQuestData("ERROR: AI Matrix failed. Fallback mission: Grab a coffee and debug the connection.");
    } finally {
      setStatus('done');
    }
  };

  if (!invite && status === 'idle') return null;

  return (
    <>
      {status === 'idle' && invite && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 w-full relative z-20"
        >
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-[2rem] animate-pulse pointer-events-none" />
          <BentoCard glowColor="primary" className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden border-primary/50 shadow-[0_0_40px_rgba(255,0,229,0.3)] bg-black/60 backdrop-blur-3xl">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary z-10 relative">
                  <img src={invite.sender.avatar_url || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800'} alt="Sender" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -inset-2 bg-primary/30 rounded-full blur-xl animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]" />
              </div>
              <div>
                <span className="font-label text-[10px] md:text-xs font-bold tracking-widest text-primary uppercase animate-pulse flex items-center gap-2">
                  <Crosshair className="w-3 h-3" /> Target Locked
                </span>
                <h3 className="font-headline text-2xl md:text-3xl font-black text-white uppercase mt-1">
                  CHALLENGE FROM <span className="text-primary">{invite.sender.codename}</span>!
                </h3>
              </div>
            </div>

            <div className="flex w-full md:w-auto items-center gap-3">
              <button 
                onClick={handleDecline}
                className="flex-1 md:flex-none px-6 py-4 rounded-xl border border-white/10 text-neutral-400 font-headline uppercase text-xs tracking-widest font-bold hover:bg-white/5 hover:text-white transition-all"
              >
                Decline
              </button>
              <button 
                onClick={handleAccept}
                className="flex-[2] md:flex-none px-8 py-4 rounded-xl bg-primary text-black font-headline uppercase text-xs md:text-sm tracking-widest font-black hover:bg-white hover:text-primary transition-all shadow-[0_0_20px_rgba(255,0,229,0.6)] active:scale-95 whitespace-nowrap"
              >
                ACCEPT & GENERATE QUEST 🎲
              </button>
            </div>
          </BentoCard>
        </motion.div>
      )}

      {/* Quest Reveal Modal */}
      <AnimatePresence>
         {(status === 'generating' || status === 'done') && (
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
           >
             <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" />
             
             {/* Explosion Neon Effect */}
             <motion.div 
               initial={{ scale: 0, opacity: 1 }}
               animate={status === 'done' ? { scale: 5, opacity: 0 } : { scale: 1, opacity: 1 }}
               transition={{ duration: 1, ease: 'easeOut' }}
               className="absolute inset-0 flex items-center justify-center pointer-events-none"
             >
               <div className="w-96 h-96 bg-gradient-to-tr from-primary via-secondary to-pink-500 rounded-full blur-[100px] opacity-60" />
             </motion.div>

             <motion.div 
               initial={{ scale: 0.9, y: 20 }}
               animate={{ scale: 1, y: 0 }}
               className="relative w-full max-w-2xl bg-[#0a0a0a] border border-primary/40 rounded-[2rem] p-8 md:p-12 shadow-[0_0_80px_rgba(168,85,247,0.5)] z-10 overflow-hidden"
             >
               {status === 'generating' ? (
                 <div className="flex flex-col items-center justify-center py-20">
                   <Zap className="w-16 h-16 text-primary animate-pulse mb-6" />
                   <h2 className="font-headline text-2xl font-black uppercase text-white tracking-widest text-center">
                     AI Date QUEST Master<br/><span className="text-secondary text-sm">is calculating optimal vectors...</span>
                   </h2>
                 </div>
               ) : (
                 <div className="relative">
                   <button 
                     onClick={() => { setStatus('idle'); setInvite(null); }}
                     className="absolute -top-4 -right-4 md:-top-6 md:-right-6 w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
                   >
                     <X className="w-5 h-5" />
                   </button>

                   <div className="text-center mb-8">
                     <span className="font-label text-xs tracking-[0.3em] font-bold text-primary uppercase mb-2 block">Match Authorized</span>
                     <h2 className="font-headline text-3xl md:text-5xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                       OFFLINE PROTOCOL<br/>INITIATED
                     </h2>
                   </div>

                   {/* Render the Quest text */}
                   <div className="bg-black/50 border border-white/10 rounded-2xl p-6 md:p-8 whitespace-pre-wrap font-body text-sm md:text-base text-neutral-200 leading-relaxed max-h-[50vh] overflow-y-auto custom-scrollbar shadow-inner mt-4">
                     {questData}
                   </div>

                   <button 
                     onClick={() => { setStatus('idle'); setInvite(null); }}
                     className="w-full mt-8 py-5 bg-gradient-to-r from-primary to-secondary text-white font-headline text-sm font-black uppercase tracking-[0.2em] rounded-xl hover:scale-[1.02] active:scale-95 transition-transform shadow-[0_0_30px_rgba(255,0,229,0.3)]"
                   >
                     ACCEPT MISSION PARAMETERS
                   </button>
                 </div>
               )}
             </motion.div>
           </motion.div>
         )}
      </AnimatePresence>
    </>
  );
}
