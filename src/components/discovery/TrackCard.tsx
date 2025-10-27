// src/components/discovery/TrackCard.tsx
import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import colors from "../../styles/colors";
import { APISong } from "../../api/types";

type Props = {
  item: APISong;
  onPress?: (item: APISong) => void;
  style?: any;
};

const TrackCard: React.FC<Props> = ({ item, onPress, style }) => {
  return (
    <TouchableOpacity style={[styles.container, style]} onPress={() => onPress?.(item)} activeOpacity={0.8}>
      <Image source={{ uri: item.cover }} style={styles.cover} />
      <Text numberOfLines={1} style={styles.title}>{item.title}</Text>
      <Text numberOfLines={1} style={styles.artist}>{item.artist}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 140,
    marginRight: 12,
  },
  cover: {
    width: "100%",
    height: 140,
    borderRadius: 8,
  },
  title: {
    marginTop: 8,
    color: colors.textPrimary,
    fontWeight: "600",
  },
  artist: {
    color: colors.textSecondary,
    marginTop: 2,
    fontSize: 12,
  },
});

export default TrackCard;
