import { Image } from "expo-image";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";
import type { Product } from "@/constants/products";
import Stepper from "@/components/Stepper";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface Props {
  product: Product;
  onPress?: () => void;
}

export function ProductCard({ product, onPress }: Props) {
  const colors = useColors();
  const scale = useSharedValue(1);
  const [imgError, setImgError] = useState(false);
  const [quantity, setQuantity] = useState(0);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 15 });
  };
  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 });
  };
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  return (
    <AnimatedPressable
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
        animStyle,
      ]}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
    >
      <View
        style={[styles.imageContainer, { backgroundColor: colors.secondary }]}
      >
        {product.badge ? (
          <View
            style={[styles.badge, { backgroundColor: product.badgeColor }]}
          >
            <Text style={styles.badgeText}>{product.badge}</Text>
          </View>
        ) : null}
        {!imgError ? (
          <Image
            source={{ uri: product.img }}
            style={styles.image}
            contentFit="contain"
            onError={() => setImgError(true)}
          />
        ) : (
          <View style={styles.imageFallback}>
            <Text style={[styles.fallbackInitial, { color: colors.primary }]}>
              {product.name[0]}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.info}>
        <Text
          style={[styles.origin, { color: colors.mutedForeground }]}
          numberOfLines={1}
        >
          {product.origin}
        </Text>
        <Text
          style={[styles.name, { color: colors.foreground }]}
          numberOfLines={1}
        >
          {product.name}
        </Text>
        <Text
          style={[styles.process, { color: colors.mutedForeground }]}
          numberOfLines={1}
        >
          {product.process}
        </Text>

        <View style={styles.notes}>
          {product.notes.slice(0, 2).map((note) => (
            <View
              key={note}
              style={[styles.noteTag, { borderColor: colors.border, backgroundColor: colors.muted }]}
            >
              <Text style={[styles.noteText, { color: colors.mutedForeground }]}>
                {note}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={[styles.price, { color: colors.foreground }]}>
            {product.price}
          </Text>
          {quantity === 0 ? (
            <Pressable
              style={[styles.addBtn, { backgroundColor: colors.primary }]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setQuantity(1);
              }}
            >
              <Text style={styles.addBtnText}>ADD</Text>
            </Pressable>
          ) : (
            <Stepper
              size="sm"
              value={quantity}
              min={0}
              max={10}
              onDecrement={() => setQuantity((q) => q - 1)}
              onIncrement={() => setQuantity((q) => q + 1)}
            />
          )}
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    overflow: "hidden",
    marginBottom: 12,
  },
  imageContainer: {
    height: 160,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: 8,
    left: 8,
    zIndex: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  badgeText: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "700" as const,
    letterSpacing: 0.8,
  },
  image: {
    width: "80%",
    height: "80%",
  },
  imageFallback: {
    width: 64,
    height: 64,
    alignItems: "center",
    justifyContent: "center",
  },
  fallbackInitial: {
    fontSize: 32,
    fontWeight: "700" as const,
  },
  info: {
    padding: 12,
  },
  origin: {
    fontSize: 10,
    fontWeight: "600" as const,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: "700" as const,
    marginBottom: 2,
  },
  process: {
    fontSize: 11,
    marginBottom: 8,
  },
  notes: {
    flexDirection: "row",
    gap: 4,
    marginBottom: 10,
    flexWrap: "wrap",
  },
  noteTag: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 20,
    borderWidth: 1,
  },
  noteText: {
    fontSize: 10,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  price: {
    fontSize: 16,
    fontWeight: "700" as const,
  },
  addBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  addBtnText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700" as const,
    letterSpacing: 0.8,
  },
});
