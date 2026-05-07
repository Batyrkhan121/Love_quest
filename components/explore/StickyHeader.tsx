"use client";
import React, { useState } from "react";
import { Search } from "lucide-react";

export function StickyHeader() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", label: "All Students" },
    { id: "uni", label: "My University" },
    { id: "friends", label: "Friendship" },
    { id: "1on1", label: "1-on-1 Quests" }
  ];

  return (
    <div className="sticky top-[72px] md:top-20 z-40 backdrop-blur-2xl bg-neutral-900/40 border-b border-white/10 pb-4 pt-4 -mx-6 px-6 mb-8 transition-all shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search Bar */}
        <div className="relative w-full md:w-96 group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-neutral-400 group-focus-within:text-primary transition-colors duration-300" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-4 py-3.5 bg-black/60 border border-white/10 rounded-2xl text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-body text-sm shadow-inner"
            placeholder="Search roster by name, vibe..."
          />
          <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5 pointer-events-none group-hover:ring-white/20 transition-all" />
        </div>

        {/* Filter Chips */}
        <div className="flex overflow-x-auto w-full md:w-auto gap-3 pb-2 md:pb-0 scrollbar-hide">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-xl border text-xs md:text-sm font-label uppercase tracking-widest font-black transition-all duration-300 ${
                activeFilter === filter.id 
                  ? "bg-primary/20 border-primary text-primary shadow-[0_0_15px_rgba(255,0,229,0.3)]" 
                  : "bg-white/5 border-white/10 text-neutral-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
