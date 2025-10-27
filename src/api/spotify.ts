// src/api/spotify.ts
const SPOTIFY_BASE_URL = "https://api.spotify.com/v1";

/**
 * Fetch data from Spotify API.
 * @param {string} endpoint - Example: "/browse/new-releases" or "/search?q=drake&type=track"
 * @param {string} token - Your Spotify Access Token
 */
export const fetchFromSpotify = async (endpoint: string, token: string) => {
  try {
    const res = await fetch(`${SPOTIFY_BASE_URL}${endpoint}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      throw new Error(`Spotify API error: ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.error("Spotify fetch error:", error);
    return null;
  }
};

/**
 * Example: get new releases (albums/songs)
 */
export const getNewReleases = async (token: string) => {
  const data = await fetchFromSpotify("/browse/new-releases?limit=10", token);
  return data?.albums?.items || [];
};

/**
 * Example: search for songs
 */
export const searchSongs = async (query: string, token: string) => {
  const data = await fetchFromSpotify(`/search?q=${encodeURIComponent(query)}&type=track&limit=10`, token);
  return data?.tracks?.items || [];
};
