// src/api/demo.ts
// Simple demo/mock API wrapper that returns demo data (simulate supabase)
import demoData from "../mocks/demoData";
import { APISearchResult } from "./types";

export const demoAPI = {
  async fetchHomeFeed() {
    // Simulate network latencies if desired
    return {
      trending: demoData.trending,
      recommended: demoData.recommended,
    };
  },

  async search(q: string): Promise<APISearchResult> {
    const lower = q.trim().toLowerCase();
    if (!lower) return { tracks: [] };
    const results = demoData.allSongs.filter(
      (s) =>
        s.title.toLowerCase().includes(lower) ||
        s.artist.toLowerCase().includes(lower) ||
        (s.album || "").toLowerCase().includes(lower)
    );
    return { tracks: results };
  },
};
