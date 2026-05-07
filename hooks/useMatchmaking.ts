import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export interface MatchData {
  id: string;
  quest_id: string;
  participants: string[];
  status: "pending" | "active" | "completed" | "failed";
  created_at: string;
  expires_at: string | null;
}

export function useMatchmaking(userId: string | null) {
  const [currentMatch, setCurrentMatch] = useState<MatchData | null>(null);
  const [partners, setPartners] = useState<any[]>([]);

  useEffect(() => {
    if (!userId) return;

    // 1. Fetch initial pending match if it exists
    const fetchInitialMatch = async () => {
      const { data: matchData, error } = await supabase
        .from("matches")
        .select("*")
        .contains("participants", [userId])
        .eq("status", "pending")
        .single();
      
      if (matchData) {
        setCurrentMatch(matchData);
        fetchPartners(matchData.participants, userId);
      }
    };

    fetchInitialMatch();

    // 2. Subscribe to Realtime updates for matches table
    const channel = supabase
      .channel("schema-db-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "matches",
          filter: `participants=cs.{${userId}}`,
        },
        (payload) => {
          const newMatch = payload.new as MatchData;
          
          if (newMatch.status === "pending") {
            setCurrentMatch(newMatch);
            fetchPartners(newMatch.participants, userId);
          } else {
            // Handle active/completed statuses
            setCurrentMatch(newMatch);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId]);

  // Helper to fetch partner profile details
  const fetchPartners = async (participants: string[], currentUserId: string) => {
    const partnerIds = participants.filter((id) => id !== currentUserId);
    
    if (partnerIds.length === 0) {
      setPartners([]);
      return;
    }

    const { data: profiles, error } = await supabase
      .from("profiles")
      .select("id, name, username, vibe_role, xp")
      .in("id", partnerIds);

    if (profiles) {
      setPartners(profiles);
    }
  };

  return { currentMatch, partners };
}
