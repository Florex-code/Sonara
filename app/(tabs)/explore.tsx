// app/(tabs)/explore.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { router } from "expo-router";

export default function ExploreScreen() {
  const categories = [
    {
      id: 1,
      title: "Afrobeat Vibes",
      image:
        "https://i.scdn.co/image/ab67706f0000000271a6c6e37bb1f7b5e9028f57",
      color: "#FF9A00",
    },
    {
      id: 2,
      title: "Top Charts 🔥",
      image:
        "https://i.scdn.co/image/ab67706f00000002b43ac12ac9ee6bfa1d60b2a9",
      color: "#FF5E5E",
    },
    {
      id: 3,
      title: "RnB & Chill",
      image:
        "https://i.scdn.co/image/ab67706f00000002910f7d2f9a4e3b6f24f36d73",
      color: "#8A5CF6",
    },
    {
      id: 4,
      title: "Throwback Hits",
      image:
        "https://i.scdn.co/image/ab67706f000000028e5b8a64a254d9c42a4e732f",
      color: "#1DB954",
    },
  ];

  const trendingArtists = [
    {
      id: 1,
      name: "Rema",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/d/d9/Rema_2023_%28cropped%29.jpg",
    },
    {
      id: 2,
      name: "Wizkid",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/b/b2/Wizkid_interview_2019.jpg",
    },
    {
      id: 3,
      name: "Ayra Starr",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/3/38/Ayra_Starr_2021.jpg",
    },
    {
      id: 4,
      name: "Tems",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/f/fc/Tems_2023.jpg",
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Explore</Text>
        <TouchableOpacity onPress={() => router.push("/(tabs)/search")}>
          <Text style={styles.search}>Search</Text>
        </TouchableOpacity>
      </View>

      {/* Explore Categories */}
      <Text style={styles.sectionTitle}>Discover Genres</Text>
      <View style={styles.grid}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.card, { backgroundColor: cat.color }]}
            onPress={() => console.log("Explore:", cat.title)}
          >
            <Image source={{ uri: cat.image }} style={styles.cardImage} />
            <View style={styles.overlay} />
            <Text style={styles.cardText}>{cat.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Trending Artists */}
      <Text style={[styles.sectionTitle, { marginTop: 30 }]}>
        Trending Artists 🌍
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {trendingArtists.map((artist) => (
          <TouchableOpacity
            key={artist.id}
            style={styles.artistCard}
            onPress={() => console.log("Viewing artist:", artist.name)}
          >
            <Image source={{ uri: artist.image }} style={styles.artistImage} />
            <Text style={styles.artistName}>{artist.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F0F10", padding: 16 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: { color: "#fff", fontSize: 28, fontWeight: "900" },
  search: { color: "#8A5CF6", fontWeight: "700", fontSize: 16 },
  sectionTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 12,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    height: 160,
    borderRadius: 14,
    marginBottom: 14,
    overflow: "hidden",
    justifyContent: "flex-end",
    padding: 10,
  },
  cardImage: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.7,
    resizeMode: "cover",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  cardText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
    zIndex: 2,
  },
  artistCard: {
    alignItems: "center",
    marginRight: 18,
  },
  artistImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 6,
  },
  artistName: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
});
