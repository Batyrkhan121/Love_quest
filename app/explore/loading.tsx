import React from 'react';

export default function Loading() {
  return (
    <div className="text-white font-body overflow-x-hidden min-h-screen relative pb-20">
      
      {/* Background Elements */}
      <div className="fixed inset-0 bg-[radial-gradient(circle,#333_1px,transparent_1px)] bg-[size:32px_32px] opacity-20 z-0 pointer-events-none" />
      <div 
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background: `radial-gradient(at 0% 0%, rgba(204, 151, 255, 0.15) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(246, 115, 183, 0.15) 0px, transparent 50%)`
        }}
      />

      <main className="relative z-10 pt-32 pb-24 px-6 max-w-7xl mx-auto flex flex-col gap-10">
        
        {/* Explore Hero Skeleton */}
        <section className="mb-6 md:mb-10 flex flex-col md:flex-row justify-between gap-6 animate-pulse">
            <div className="space-y-4">
              <div className="h-4 w-24 bg-primary/20 rounded"></div>
              <div className="h-16 w-64 md:w-96 bg-neutral-800 rounded-lg"></div>
            </div>
            <div className="w-full md:w-1/3 h-24 bg-neutral-900/50 rounded-3xl border border-white/5"></div>
        </section>

        {/* Header Skeleton */}
        <div className="w-full h-20 bg-neutral-900/40 border-b border-white/5 animate-pulse rounded-2xl mb-8"></div>

        {/* Masonry Feed Skeleton */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
             <div key={i} className="w-full h-80 rounded-[2rem] bg-neutral-900/40 border border-white/10 animate-pulse break-inside-avoid"></div>
          ))}
        </div>

      </main>
    </div>
  );
}
