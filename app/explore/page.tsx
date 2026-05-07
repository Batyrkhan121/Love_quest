import React from "react";
import { StickyHeader } from "@/components/explore/StickyHeader";
import { RosterFeed } from "@/components/explore/RosterFeed";
import { Heart } from "lucide-react";
import { supabase } from "@/lib/supabase";

export const dynamic = 'force-dynamic';

export default async function ExplorePage() {
  
  // Real Server-Side Data Fetch
  const { data: profiles, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error("Error fetching roster:", error);
  }

  return (
    <div className="text-white font-body selection:bg-primary selection:text-black overflow-x-hidden min-h-screen relative pb-20">
      
      {/* Background Elements */}
      <div className="fixed inset-0 bg-[radial-gradient(circle,#333_1px,transparent_1px)] bg-[size:32px_32px] opacity-20 z-0 pointer-events-none" />
      <div 
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background: `radial-gradient(at 0% 0%, rgba(204, 151, 255, 0.15) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(246, 115, 183, 0.15) 0px, transparent 50%)`
        }}
      />

      {/* Floating Hearts */}
      <div className="fixed top-20 left-[10%] opacity-10 pointer-events-none z-0">
        <Heart className="w-24 h-24 fill-current" />
      </div>
      <div className="fixed bottom-40 right-[15%] opacity-10 pointer-events-none z-0">
        <Heart className="w-16 h-16 fill-current" />
      </div>
      <div className="fixed top-1/2 left-1/4 scale-75 opacity-10 pointer-events-none z-0">
        <Heart className="w-12 h-12 fill-current" />
      </div>

      {/* Main Content Canvas */}
      <main className="relative z-10 pt-32 pb-24 px-6 max-w-7xl mx-auto">
        
        {/* Explore Hero Section */}
        <section className="mb-6 md:mb-10 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-label text-primary uppercase tracking-[0.3em] mb-4 text-xs md:text-sm font-bold">Directory</p>
              <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase leading-none drop-shadow-lg">
                CAMPUS<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">ROSTER</span>
              </h1>
            </div>
            <div className="flex flex-col items-end gap-3 w-full md:w-1/3 mt-4 md:mt-0">
               <p className="text-neutral-400 font-body text-sm text-center md:text-right bg-neutral-900/50 p-4 lg:p-5 border border-white/10 rounded-2xl md:rounded-3xl backdrop-blur-md shadow-xl w-full">
                 Discover students on campus. Send an invite to start a quest. No swiping, just scrolling.
               </p>
            </div>
          </div>
        </section>

        {/* Sticky Utility Header */}
        <StickyHeader />

        {/* Masonry Roster Feed powered by Supabase Server Components */}
        <RosterFeed profiles={profiles || []} />

      </main>

      {/* Editorial Footer */}
      <footer className="bg-neutral-950 border-t border-white/5 py-10 md:py-12 relative z-10 mt-10 md:mt-20">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-12 gap-6 max-w-7xl mx-auto">
          <div className="font-headline font-extrabold text-neutral-200 uppercase tracking-tighter text-lg md:text-xl italic">
            DATE QUEST
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 font-body text-xs md:text-sm tracking-wide text-center">
            <a className="text-neutral-500 hover:text-pink-400 transition-colors" href="#">Terms of Engagement</a>
            <a className="text-neutral-500 hover:text-pink-400 transition-colors" href="#">Privacy Protocol</a>
            <a className="text-neutral-500 hover:text-pink-400 transition-colors" href="#">Support Quest</a>
          </div>
          <div className="text-neutral-500 font-body text-[10px] md:text-xs uppercase tracking-widest text-center">
            © 2024 DATE QUEST. LEVEL UP YOUR LOVE.
          </div>
        </div>
      </footer>
    </div>
  );
}
