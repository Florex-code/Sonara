// src/components/common/Carousel.tsx
import React from "react";
import { FlatList, ViewStyle } from "react-native";

type Props<ItemT> = {
  data: ItemT[];
  renderItem: ({ item }: { item: ItemT }) => React.ReactElement | null;
  keyExtractor?: (item: ItemT, index: number) => string;
  style?: ViewStyle;
};

function Carousel<ItemT>({ data, renderItem, keyExtractor, style }: Props<ItemT>) {
  return (
    <FlatList
      horizontal
      data={data}
      renderItem={({ item }) => renderItem({ item })}
      keyExtractor={keyExtractor as any}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={style}
    />
  );
}

export default Carousel;
