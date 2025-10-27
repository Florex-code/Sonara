// src/mocks/demoData.ts
import { APISong } from "../api/types";

const trending: APISong[] = [
  {
    id: "1",
    title: "Golden Hour",
    artist: "JVKE",
    cover: "https://i.scdn.co/image/ab67616d0000b273e1f90a28dd700dd9eb8e0c2b",
  },
  {
    id: "2",
    title: "As It Was",
    artist: "Harry Styles",
    cover: "https://i.scdn.co/image/ab67616d0000b273b65b946dd94a3dbb7e0e5e9f",
  },
];

const recommended: APISong[] = [
  {
    id: "3",
    title: "Calm Down",
    artist: "Rema",
    cover: "https://i.scdn.co/image/ab67616d0000b273ecb3e8a8ec57d2b932cfb1a8",
  },
  {
    id: "4",
    title: "Flowers",
    artist: "Miley Cyrus",
    cover: "https://i.scdn.co/image/ab67616d0000b273b7c5f3d24d7cb8e09a1b8c25",
  },
];

const allSongs: APISong[] = [...trending, ...recommended];

export default {
  trending,
  recommended,
  allSongs,
};
