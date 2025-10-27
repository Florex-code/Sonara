// src/hooks/useHomeFeed.ts
import { useEffect, useState } from "react";
import { trendingsongs, recommendedsongs } from "../data/localsongs";
import type { Song } from "../types";

export const useHomeFeed = () => {
  const [trending, setTrending] = useState<Song[]>([]);
  const [recommended, setRecommended] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mimic loading delay (simulate fetch)
    const timer = setTimeout(() => {
      setTrending(trendingsongs);
      setRecommended(recommendedsongs);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return { trending, recommended, loading };
};
