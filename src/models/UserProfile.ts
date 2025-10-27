// src/models/UserProfile.ts
export interface UserProfile {
  id: string;
  displayName?: string;
  avatarUrl?: string;
  favorites?: string[]; // track ids
}
