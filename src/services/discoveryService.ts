// src/services/discoveryService.ts
import { demoAPI } from "../api/demo";
import demoData from "../mocks/demoData";
import { APISong } from "../api/types";

export const discoveryService = {
  async getHomeFeed(): Promise<{ trending: APISong[]; recommended: APISong[] }> {
    // swap to demoAPI.fetchHomeFeed() or a remote service
    try {
      return await demoAPI.fetchHomeFeed();
    } catch (e) {
      // fallback
      return { trending: demoData.trending, recommended: demoData.recommended };
    }
  },

  async search(q: string) {
    return demoAPI.search(q);
  },
};
