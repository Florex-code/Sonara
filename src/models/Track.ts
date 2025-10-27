// src/models/Track.ts
export interface Track {
  id: string;
  title: string;
  artist: string;
  cover: string;
  album?: string;
  durationMs?: number;
}
