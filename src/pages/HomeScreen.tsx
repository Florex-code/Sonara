import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
} from "react-native";
import { Audio } from "expo-av";
import { router } from "expo-router";
import { useHomeFeed } from "../hooks/useHomeFeed";
import type { Song } from "../types";

declare global {
  var soundObj: Audio.Sound | null;
  var currentSong: Song | null;
  var isPlaying: boolean;
}

export default function HomeScreen() {
  const { trending, recommended, loading } = useHomeFeed();
  const [nowPlaying, setNowPlaying] = useState<Song | null>(null);
  const fadeAnim = new Animated.Value(0);

  const fadeIn = () => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    // Setup audio mode
    Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      staysActiveInBackground: true,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: false,
    });
    return () => {
      global.soundObj?.unloadAsync();
    };
  }, []);

  const playSong = async (song: Song) => {
    try {
      if (global.currentSong?.id === song.id && global.soundObj) {
        const status = await global.soundObj.getStatusAsync();
        if (status.isLoaded && status.isPlaying) {
          await global.soundObj.pauseAsync();
          global.isPlaying = false;
          console.log("Paused:", song.title);
        } else {
          await global.soundObj.playAsync();
          global.isPlaying = true;
          console.log("Resumed:", song.title);
        }
        return;
      }

      // Stop previous song
      if (global.soundObj) {
        await global.soundObj.stopAsync();
        await global.soundObj.unloadAsync();
        global.soundObj = null;
      }

      console.log("Loading new song:", song.title);
      const { sound } = await Audio.Sound.createAsync(
        { uri: song.audio },
        { shouldPlay: true }
      );

      global.soundObj = sound;
      global.currentSong = song;
      global.isPlaying = true;
      setNowPlaying(song);
      fadeIn();
    } catch (error) {
      console.error("Playback error:", error);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#8A5CF6" />
        <Text style={styles.loadingText}>Loading your music...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>Sonara</Text>
          <TouchableOpacity onPress={() => router.push("/(tabs)/search")}>
            <Text style={styles.search}>Search</Text>
          </TouchableOpacity>
        </View>

        {/* FEATURED BANNER */}
        <View style={styles.banner}>
          <Image
            source={{
              uri: "ihttps://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
            }}
            style={styles.bannerImage}
          />
          <View style={styles.bannerOverlay} />
          <View style={styles.bannerTextContainer}>
            <Text style={styles.bannerTitle}>Your Daily Vibes 🌙</Text>
            <Text style={styles.bannerSubtitle}>
              Curated for your mood and moments
            </Text>
            <TouchableOpacity
              style={styles.playNowButton}
              onPress={() => playSong(trending[0])}
            >
              <Text style={styles.playNowText}>▶ Play Now</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* TRENDING */}
        <Text style={styles.sectionTitle}>Trending Now 🔥</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {trending.map((song) => (
            <TouchableOpacity
              key={song.id}
              style={styles.card}
              onPress={() => playSong(song)}
            >
              <Image source={{ uri: song.image }} style={styles.cardImage} />
              <Text style={styles.songTitle}>{song.title}</Text>
              <Text style={styles.songArtist}>{song.artist}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* RECOMMENDED */}
        <Text style={[styles.sectionTitle, { marginTop: 28 }]}>
          Recommended For You 💫
        </Text>
        {recommended.map((song) => (
          <TouchableOpacity
            key={song.id}
            style={styles.listItem}
            onPress={() => playSong(song)}
          >
            <Image source={{ uri: song.image }} style={styles.listImage} />
            <View style={{ flex: 1 }}>
              <Text style={styles.songTitle}>{song.title}</Text>
              <Text style={styles.songArtist}>{song.artist}</Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.heart}>♡</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* NOW PLAYING BAR */}
      {nowPlaying && (
        <Animated.View style={[styles.nowPlayingBar, { opacity: fadeAnim }]}>
          <Image source={{ uri: nowPlaying.image }} style={styles.nowPlayingImg} />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.nowPlayingTitle}>{nowPlaying.title}</Text>
            <Text style={styles.nowPlayingArtist}>{nowPlaying.artist}</Text>
          </View>
          <TouchableOpacity onPress={() => playSong(nowPlaying)}>
            <Text style={styles.playIcon}>{global.isPlaying ? "⏸" : "▶"}</Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </View>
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
  banner: {
    position: "relative",
    height: 220,
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: 22,
  },
  bannerImage: { width: "100%", height: "100%", resizeMode: "cover" },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  bannerTextContainer: {
    position: "absolute",
    bottom: 20,
    left: 20,
  },
  bannerTitle: { color: "#fff", fontSize: 22, fontWeight: "800" },
  bannerSubtitle: { color: "#ccc", fontSize: 14, marginBottom: 8 },
  playNowButton: {
    backgroundColor: "#8A5CF6",
    paddingVertical: 6,
    paddingHorizontal: 18,
    borderRadius: 20,
  },
  playNowText: { color: "#fff", fontWeight: "800" },
  sectionTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 12,
  },
  card: { width: 140, marginRight: 16 },
  cardImage: {
    width: "100%",
    height: 140,
    borderRadius: 14,
    marginBottom: 8,
  },
  songTitle: { color: "#fff", fontWeight: "700", fontSize: 14 },
  songArtist: { color: "#aaa", fontSize: 12 },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 12,
    padding: 8,
  },
  listImage: { width: 60, height: 60, borderRadius: 8, marginRight: 12 },
  heart: { color: "#ff5ea9", fontSize: 22 },
  nowPlayingBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1c1c1e",
    borderRadius: 20,
    padding: 10,
    position: "absolute",
    bottom: 20,
    left: 16,
    right: 16,
    elevation: 8,
  },
  nowPlayingImg: { width: 50, height: 50, borderRadius: 10 },
  nowPlayingTitle: { color: "#fff", fontWeight: "700" },
  nowPlayingArtist: { color: "#aaa", fontSize: 12 },
  playIcon: { color: "#8A5CF6", fontSize: 26, fontWeight: "bold" },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0F0F10",
  },
  loadingText: { color: "#ccc", marginTop: 10 },
});
