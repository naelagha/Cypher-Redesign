import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as WebBrowser from "expo-web-browser";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

const STATS = [
  { value: "2019", label: "Founded" },
  { value: "15+", label: "Origins" },
  { value: "50+", label: "Blends" },
  { value: "Dubai", label: "Roasted In" },
];

const VALUES = [
  {
    icon: "droplet" as const,
    title: "Origin First",
    desc: "Every bean is traceable to its farm. We visit producers directly to ensure quality and ethical sourcing.",
  },
  {
    icon: "zap" as const,
    title: "Small-Batch Roasting",
    desc: "Roasted weekly in Dubai to order. No warehouses. No stale coffee. Just peak freshness.",
  },
  {
    icon: "home" as const,
    title: "Reengineered for Home",
    desc: "Café-quality espresso at a fraction of the cost with our subscription machines and freshly roasted beans.",
  },
];

export default function AboutScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topInset = Platform.OS === "web" ? 67 : insets.top;

  const handleWebsite = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await WebBrowser.openBrowserAsync("https://www.bycypher.com");
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      {/* Hero banner */}
      <LinearGradient
        colors={["#00B18F", "#005C4A"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.heroBanner, { paddingTop: topInset + 24 }]}
      >
        <Text style={styles.heroLabel}>CYPHER URBAN ROASTERY</Text>
        <Text style={styles.heroTagline}>
          Specialty coffee,{"\n"}reengineered.
        </Text>
        <Text style={styles.heroYear}>Est. 2019 · Dubai, UAE</Text>
      </LinearGradient>

      {/* Stats */}
      <View
        style={[
          styles.statsRow,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        {STATS.map((s, i) => (
          <React.Fragment key={s.label}>
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: colors.foreground }]}>
                {s.value}
              </Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>
                {s.label}
              </Text>
            </View>
            {i < STATS.length - 1 && (
              <View
                style={[styles.statDivider, { backgroundColor: colors.border }]}
              />
            )}
          </React.Fragment>
        ))}
      </View>

      {/* Story */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
          Our Story
        </Text>
        <Text style={[styles.body, { color: colors.mutedForeground }]}>
          Cypher Urban Roastery was born from a single obsession: why should great
          espresso only exist in cafés? We set out to bridge the gap between
          specialty coffee culture and home brewing — sourcing exceptional beans
          from Ethiopia, Brazil, Uganda and beyond, roasting them weekly in Dubai,
          and delivering them fresh to your door.
        </Text>
        <Text style={[styles.body, { color: colors.mutedForeground, marginTop: 12 }]}>
          Our subscription model pairs world-class beans with professional
          espresso machines, so every cup you brew at home rivals anything a
          barista could make — at a fraction of the cost.
        </Text>
      </View>

      {/* Values */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
          What We Stand For
        </Text>
        <View style={styles.valuesList}>
          {VALUES.map((v) => (
            <View
              key={v.title}
              style={[
                styles.valueCard,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <View
                style={[styles.valueIcon, { backgroundColor: colors.primary + "20" }]}
              >
                <Feather name={v.icon} size={20} color={colors.primary} />
              </View>
              <View style={styles.valueText}>
                <Text style={[styles.valueTitle, { color: colors.foreground }]}>
                  {v.title}
                </Text>
                <Text
                  style={[styles.valueDesc, { color: colors.mutedForeground }]}
                >
                  {v.desc}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* CTA */}
      <View style={styles.section}>
        <Pressable
          style={[
            styles.websiteBtn,
            { backgroundColor: colors.foreground },
          ]}
          onPress={handleWebsite}
        >
          <Text style={[styles.websiteBtnText, { color: colors.background }]}>
            VISIT BYCYPHER.COM
          </Text>
          <Feather name="external-link" size={14} color={colors.background} />
        </Pressable>
      </View>

      <View
        style={{ height: Platform.OS === "web" ? 34 + 84 : 20 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  heroBanner: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  heroLabel: {
    fontSize: 11,
    fontWeight: "700" as const,
    letterSpacing: 1.5,
    color: "rgba(247,244,239,0.6)",
    marginBottom: 12,
  },
  heroTagline: {
    fontSize: 42,
    fontFamily: "CormorantGaramond_700Bold",
    color: "#F7F4EF",
    lineHeight: 48,
    letterSpacing: 0,
    marginBottom: 12,
  },
  heroYear: {
    fontSize: 13,
    color: "rgba(247,244,239,0.55)",
    fontWeight: "500" as const,
  },
  statsRow: {
    flexDirection: "row",
    paddingVertical: 20,
    borderTopWidth: 0,
    borderBottomWidth: 1,
  },
  stat: {
    flex: 1,
    alignItems: "center",
    gap: 3,
  },
  statValue: {
    fontSize: 24,
    fontFamily: "CormorantGaramond_700Bold",
    letterSpacing: 0,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "500" as const,
  },
  statDivider: {
    width: 1,
    marginVertical: 4,
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 32,
  },
  sectionTitle: {
    fontSize: 26,
    fontFamily: "CormorantGaramond_600SemiBold",
    letterSpacing: 0,
    marginBottom: 14,
  },
  body: {
    fontSize: 15,
    lineHeight: 24,
  },
  valuesList: {
    gap: 12,
  },
  valueCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  valueIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  valueText: {
    flex: 1,
    gap: 4,
  },
  valueTitle: {
    fontSize: 15,
    fontWeight: "700" as const,
  },
  valueDesc: {
    fontSize: 13,
    lineHeight: 19,
  },
  websiteBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  websiteBtnText: {
    fontSize: 13,
    fontWeight: "700" as const,
    letterSpacing: 0.8,
  },
});
