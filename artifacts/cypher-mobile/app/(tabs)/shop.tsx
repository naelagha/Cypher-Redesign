import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ProductCard } from "@/components/ProductCard";
import { products } from "@/constants/products";
import { useColors } from "@/hooks/useColors";

type FilterId = "all" | "beans" | "capsules" | "light" | "medium" | "specialty";

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "beans", label: "BEANS" },
  { id: "capsules", label: "CAPSULES" },
  { id: "light", label: "LIGHT" },
  { id: "medium", label: "MEDIUM" },
  { id: "specialty", label: "SPECIALTY" },
];

export default function ShopScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topInset = Platform.OS === "web" ? 67 : insets.top;
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

  const filtered = products.filter((p) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "beans") return p.category === "beans";
    if (activeFilter === "capsules") return p.category === "capsules";
    return p.tags.includes(activeFilter);
  });

  const handleFilterPress = (id: FilterId) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setActiveFilter(id);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: topInset + 16,
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>
          Shop
        </Text>
        <Text style={[styles.headerCount, { color: colors.mutedForeground }]}>
          {filtered.length} products
        </Text>
      </View>

      {/* Filter Tabs */}
      <View
        style={[
          styles.filterBar,
          { backgroundColor: colors.background, borderBottomColor: colors.border },
        ]}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {FILTERS.map((f) => (
            <Pressable
              key={f.id}
              style={[
                styles.filterChip,
                {
                  backgroundColor:
                    activeFilter === f.id ? colors.primary : colors.muted,
                  borderColor:
                    activeFilter === f.id ? colors.primary : colors.border,
                },
              ]}
              onPress={() => handleFilterPress(f.id)}
            >
              <Text
                style={[
                  styles.filterText,
                  {
                    color:
                      activeFilter === f.id
                        ? colors.primaryForeground
                        : colors.mutedForeground,
                  },
                ]}
              >
                {f.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Product Grid */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={[
          styles.grid,
          {
            paddingBottom:
              Platform.OS === "web" ? 34 + 84 + 16 : insets.bottom + 100,
          },
        ]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <ProductCard product={item} />
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text
              style={[styles.emptyTitle, { color: colors.foreground }]}
            >
              No products
            </Text>
            <Text
              style={[styles.emptyDesc, { color: colors.mutedForeground }]}
            >
              No products match this filter.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 34,
    fontFamily: "CormorantGaramond_700Bold",
    letterSpacing: 0,
  },
  headerCount: {
    fontSize: 13,
    fontWeight: "500" as const,
  },
  filterBar: {
    borderBottomWidth: 1,
    paddingVertical: 12,
  },
  filterScroll: {
    paddingHorizontal: 20,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  filterText: {
    fontSize: 11,
    fontWeight: "700" as const,
    letterSpacing: 0.6,
  },
  grid: {
    paddingHorizontal: 12,
    paddingTop: 16,
  },
  row: {
    gap: 12,
    marginHorizontal: 8,
  },
  cardWrapper: {
    flex: 1,
  },
  empty: {
    alignItems: "center",
    paddingTop: 80,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700" as const,
  },
  emptyDesc: {
    fontSize: 14,
  },
});
