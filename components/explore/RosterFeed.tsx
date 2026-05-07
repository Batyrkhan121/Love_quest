"use client";
import React from 'react';
import { ProfileCard } from './ProfileCard';

interface Profile {
  id: string;
  name?: string;
  codename: string;
  avatar_url: string | null;
  university: string | null;
  interests: string[] | null;
  looking_for: string | null;
  success_rate: number;
  telegram_tag: string | null;
}

export function RosterFeed({ profiles }: { profiles: Profile[] }) {
  if (!profiles || profiles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-neutral-500 font-body border border-dashed border-white/10 rounded-3xl bg-neutral-900/40 backdrop-blur-md">
        <p className="font-headline tracking-widest uppercase mb-2">No students found</p>
        <p className="text-sm">Be the first to join the campus roster!</p>
      </div>
    );
  }

  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
      {profiles.map((profile, i) => {
        // Derive badge color pseudo-randomly based on ID or university name
        const uni = profile.university || "CAMPUS";
        const charCode = uni.charCodeAt(0) || 0;
        const colors = ["cyan", "pink", "yellow"] as const;
        const badgeColor = colors[charCode % 3];
        
        // Use placeholder avatar if null
        const avatar = profile.avatar_url || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800";

        return (
          <div key={profile.id} className="break-inside-avoid">
            <ProfileCard 
              id={profile.id}
              name={profile.codename || profile.name || "Unknown"}
              age={18 + (charCode % 6)} // Simulated dynamic age since DB doesn't track it
              university={uni}
              badgeColor={badgeColor}
              interests={profile.interests || ["Explorer"]}
              quote={profile.looking_for || "Ready for a quest."}
              imageUrl={avatar} 
              telegramTag={profile.telegram_tag}
            />
          </div>
        );
      })}
    </div>
  );
}
