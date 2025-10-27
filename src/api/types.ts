// src/api/types.ts
export interface APISong {
  id: string | number;
  title: string;
  artist: string;
  cover: string;
  album?: string;
  durationMs?: number;
}

export interface APISearchResult {
  tracks: APISong[];
}
