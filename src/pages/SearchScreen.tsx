// src/pages/SearchScreen.tsx
import React, { useState, useCallback } from "react";
import { View, TextInput, FlatList, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import colors from "../styles/colors";
import { discoveryService } from "../services/discoveryService";
import { debounce } from "../util/debounce";
import { APISong } from "../api/types";

const SearchScreen: React.FC = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<APISong[]>([]);
  const [loading, setLoading] = useState(false);

  const doSearch = async (q: string) => {
    setLoading(true);
    const res = await discoveryService.search(q);
    setResults(res.tracks);
    setLoading(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(debounce(doSearch, 300), []);

  const onChange = (text: string) => {
    setQuery(text);
    if (!text.trim()) {
      setResults([]);
      return;
    }
    debouncedSearch(text);
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search songs, artists..."
        placeholderTextColor={colors.textSecondary}
        style={styles.input}
        value={query}
        onChangeText={onChange}
      />

      {loading && <Text style={styles.status}>Searching...</Text>}

      <FlatList
        data={results}
        keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.row} onPress={() => console.log("open", item.id)}>
            <Image source={{ uri: item.cover }} style={styles.thumb} />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.artist}>{item.artist}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No results</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  input: { backgroundColor: colors.surface, color: colors.textPrimary, padding: 12, borderRadius: 10 },
  status: { color: colors.textSecondary, marginTop: 8 },
  row: { flexDirection: "row", marginTop: 12, alignItems: "center" },
  thumb: { width: 60, height: 60, borderRadius: 8 },
  title: { color: colors.textPrimary, fontWeight: "600" },
  artist: { color: colors.textSecondary },
  empty: { marginTop: 24, color: colors.textSecondary, textAlign: "center" },
});

export default SearchScreen;
