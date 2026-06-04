import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import React from "react";
import {
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { products } from "@/constants/products";
import { ProductCard } from "@/components/ProductCard";

const { width } = Dimensions.get("window");

const VALUE_PROPS = [
  { label: "ORIGIN", desc: "15+ single\norigins" },
  { label: "ROAST", desc: "Small-batch\nprecision" },
  { label: "BREW", desc: "From AED\n3.25/cup" },
];

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topInset = Platform.OS === "web" ? 67 : insets.top;
  const featured = products.filter((p) => p.category === "beans").slice(0, 5);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      {/* HERO */}
      <View style={[styles.hero, { height: width * 1.35 }]}>
        <Image
          source={require("@/assets/images/hero-coffee.png")}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
        />
        <LinearGradient
          colors={[
            "rgba(13,13,13,0.05)",
            "rgba(13,13,13,0.4)",
            "rgba(13,13,13,0.92)",
          ]}
          locations={[0, 0.5, 1]}
          style={StyleSheet.absoluteFill}
        />
        <View style={[styles.heroContent, { paddingTop: topInset + 24 }]}>
          <Text style={[styles.heroEyebrow, { color: colors.accent }]}>
            SPECIALTY COFFEE · DUBAI
          </Text>
          <Text style={styles.heroTitle}>CYPHER{"\n"}URBAN{"\n"}ROASTERY</Text>
          <Text style={styles.heroSub}>Reengineered for home.</Text>
          <View style={styles.heroCtas}>
            <Pressable
              style={[styles.ctaPrimary, { backgroundColor: colors.primary }]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                router.push("/(tabs)/shop");
              }}
            >
              <Text style={styles.ctaPrimaryText}>SHOP BEANS</Text>
            </Pressable>
            <Pressable
              style={styles.ctaSecondary}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.push("/(tabs)/subscribe");
              }}
            >
              <Text style={styles.ctaSecondaryText}>SUBSCRIBE</Text>
            </Pressable>
          </View>
        </View>
      </View>

      {/* VALUE STRIP */}
      <View
        style={[
          styles.valueStrip,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        {VALUE_PROPS.map((v, i) => (
          <React.Fragment key={v.label}>
            <View style={styles.valueProp}>
              <Text style={[styles.valuePropLabel, { color: colors.accent }]}>
                {v.label}
              </Text>
              <Text
                style={[styles.valuePropDesc, { color: colors.mutedForeground }]}
              >
                {v.desc}
              </Text>
            </View>
            {i < VALUE_PROPS.length - 1 && (
              <View
                style={[styles.valueDivider, { backgroundColor: colors.border }]}
              />
            )}
          </React.Fragment>
        ))}
      </View>

      {/* FEATURED BEANS */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            This Week&apos;s Picks
          </Text>
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push("/(tabs)/shop");
            }}
          >
            <Text style={[styles.sectionLink, { color: colors.primary }]}>
              VIEW ALL →
            </Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredScroll}
        >
          {featured.map((product) => (
            <View key={product.id} style={styles.featuredCard}>
              <ProductCard
                product={product}
                onPress={() => router.push("/(tabs)/shop")}
              />
            </View>
          ))}
        </ScrollView>
      </View>

      {/* SUBSCRIPTION TEASER */}
      <Pressable
        style={[styles.subTeaser, { backgroundColor: colors.foreground }]}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          router.push("/(tabs)/subscribe");
        }}
      >
        <LinearGradient
          colors={["#00B18F", "#009478"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.subTeaserContent}>
          <Text style={styles.subTeaserEyebrow}>SAVE UP TO 75%</Text>
          <Text style={styles.subTeaserTitle}>
            Café quality.{"\n"}Home price.
          </Text>
          <Text style={styles.subTeaserDesc}>
            From AED 3.25 per cup with a Cypher subscription.
          </Text>
          <View style={styles.subTeaserBtn}>
            <Text style={styles.subTeaserBtnText}>CALCULATE SAVINGS →</Text>
          </View>
        </View>
      </Pressable>

      {/* BOTTOM PADDING */}
      <View
        style={{ height: Platform.OS === "web" ? 34 + 84 : 20 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: {
    width: "100%",
    justifyContent: "flex-end",
  },
  heroContent: {
    paddingHorizontal: 24,
    paddingBottom: 36,
  },
  heroEyebrow: {
    fontSize: 11,
    fontWeight: "700" as const,
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  heroTitle: {
    fontSize: 52,
    fontFamily: "CormorantGaramond_700Bold",
    color: "#F7F4EF",
    lineHeight: 56,
    letterSpacing: 0,
    marginBottom: 10,
  },
  heroSub: {
    fontSize: 16,
    color: "rgba(247,244,239,0.65)",
    marginBottom: 28,
    fontWeight: "400" as const,
  },
  heroCtas: {
    flexDirection: "row",
    gap: 12,
  },
  ctaPrimary: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 4,
  },
  ctaPrimaryText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700" as const,
    letterSpacing: 1,
  },
  ctaSecondary: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: "rgba(247,244,239,0.35)",
  },
  ctaSecondaryText: {
    color: "#F7F4EF",
    fontSize: 12,
    fontWeight: "700" as const,
    letterSpacing: 1,
  },
  valueStrip: {
    flexDirection: "row",
    paddingVertical: 20,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  valueProp: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  valuePropLabel: {
    fontSize: 11,
    fontWeight: "700" as const,
    letterSpacing: 1.2,
  },
  valuePropDesc: {
    fontSize: 11,
    textAlign: "center",
    lineHeight: 16,
  },
  valueDivider: {
    width: 1,
    marginVertical: 4,
  },
  section: {
    paddingTop: 32,
    paddingBottom: 8,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 26,
    fontFamily: "CormorantGaramond_600SemiBold",
    letterSpacing: 0,
  },
  sectionLink: {
    fontSize: 11,
    fontWeight: "700" as const,
    letterSpacing: 0.8,
  },
  featuredScroll: {
    paddingHorizontal: 20,
    gap: 12,
  },
  featuredCard: {
    width: 180,
  },
  subTeaser: {
    marginHorizontal: 20,
    marginTop: 24,
    borderRadius: 12,
    overflow: "hidden",
  },
  subTeaserContent: {
    padding: 28,
  },
  subTeaserEyebrow: {
    fontSize: 11,
    fontWeight: "700" as const,
    letterSpacing: 1.5,
    color: "rgba(247,244,239,0.7)",
    marginBottom: 8,
  },
  subTeaserTitle: {
    fontSize: 34,
    fontFamily: "CormorantGaramond_700Bold",
    color: "#F7F4EF",
    lineHeight: 38,
    marginBottom: 10,
  },
  subTeaserDesc: {
    fontSize: 14,
    color: "rgba(247,244,239,0.75)",
    marginBottom: 24,
    lineHeight: 20,
  },
  subTeaserBtn: {
    alignSelf: "flex-start",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 4,
    backgroundColor: "rgba(247,244,239,0.15)",
    borderWidth: 1,
    borderColor: "rgba(247,244,239,0.25)",
  },
  subTeaserBtnText: {
    color: "#F7F4EF",
    fontSize: 12,
    fontWeight: "700" as const,
    letterSpacing: 0.8,
  },
});
