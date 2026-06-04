import React, { useRef, useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  Platform,
} from "react-native";
import ViewShot, { type ViewShotRef } from "react-native-view-shot";
import * as Sharing from "expo-sharing";
import * as Haptics from "expo-haptics";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ROICardData {
  monthlySavings: number;
  annualSavings: number;
  currentMonthlyCost: number;
  subscriptionCost: number;
  drinksPerDay: number;
  method: "cafe" | "capsules";
  planLabel: string;
  machineName: string;
  breakEvenMonths: number | null;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const fmtAed = (n: number) =>
  `AED ${Math.round(Math.abs(n)).toLocaleString("en-AE")}`;

// ─── Branded Card (captured by ViewShot) ─────────────────────────────────────

export function ROIBrandedCard({ data }: { data: ROICardData }) {
  const isPositive = data.monthlySavings > 0;
  return (
    <View style={card.container}>
      {/* Glow accent */}
      <View style={card.glow} pointerEvents="none" />

      {/* Brand strip */}
      <View style={card.brandRow}>
        <View style={card.logoBox}>
          <Text style={card.logoEmoji}>☕</Text>
        </View>
        <View>
          <Text style={card.brandName}>CYPHER</Text>
          <Text style={card.brandSub}>Urban Roastery · ROI Hub</Text>
        </View>
      </View>

      {/* Label */}
      <Text style={card.calcLabel}>Coffee Savings Calculator</Text>

      {/* Hero number */}
      <Text style={[card.heroValue, !isPositive && card.heroNeutral]}>
        {isPositive ? "+" : ""}
        {fmtAed(data.annualSavings)}
      </Text>
      <Text style={card.heroSub}>saved on coffee per year</Text>

      {/* Stat row */}
      <View style={card.statRow}>
        <View style={card.statBox}>
          <Text style={card.statLabel}>MONTHLY SAVING</Text>
          <Text style={[card.statValue, { color: "#00B18F" }]}>
            {isPositive ? "+" : ""}
            {fmtAed(data.monthlySavings)}
          </Text>
        </View>
        <View style={card.statBox}>
          <Text style={card.statLabel}>CYPHER PLAN</Text>
          <Text style={card.statValue}>{fmtAed(data.subscriptionCost)}/mo</Text>
        </View>
      </View>

      {/* Detail line */}
      <Text style={card.detailLine}>
        {data.drinksPerDay} cups/day ·{" "}
        {data.method === "cafe" ? "café" : "capsules"} vs {data.planLabel} plan
        · {data.machineName}
        {data.breakEvenMonths !== null
          ? ` · Break-even: ${data.breakEvenMonths.toFixed(1)} mo`
          : ""}
      </Text>

      {/* Footer */}
      <View style={card.footer}>
        <Text style={card.footerText}>bycypher.com</Text>
        <Text style={card.footerText}>Personalised ROI calculation</Text>
      </View>
    </View>
  );
}

const card = StyleSheet.create({
  container: {
    width: 320,
    backgroundColor: "#0D0D0D",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    padding: 28,
    overflow: "hidden",
  },
  glow: {
    position: "absolute",
    top: -50,
    right: -50,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(0,177,143,0.15)",
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 22,
  },
  logoBox: {
    width: 30,
    height: 30,
    borderRadius: 7,
    backgroundColor: "#00B18F",
    alignItems: "center",
    justifyContent: "center",
  },
  logoEmoji: { fontSize: 15 },
  brandName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 0.5,
  },
  brandSub: {
    fontSize: 9,
    color: "#555",
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  calcLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
    color: "#00B18F",
    marginBottom: 8,
  },
  heroValue: {
    fontSize: 42,
    fontWeight: "700",
    color: "#C8A96E",
    lineHeight: 46,
  },
  heroNeutral: { color: "#888" },
  heroSub: {
    fontSize: 12,
    color: "#aaa",
    marginTop: 4,
    marginBottom: 18,
  },
  statRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  statBox: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 10,
    padding: 12,
  },
  statLabel: {
    fontSize: 8,
    color: "#666",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
  detailLine: {
    fontSize: 10,
    color: "#555",
    lineHeight: 15,
    marginBottom: 16,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.07)",
    paddingTop: 12,
  },
  footerText: {
    fontSize: 9,
    color: "#444",
  },
});

// ─── Share Button ─────────────────────────────────────────────────────────────

interface ShareROIButtonProps {
  data: ROICardData;
}

export default function ShareROIButton({ data }: ShareROIButtonProps) {
  const viewShotRef = useRef<ViewShotRef>(null);
  const [status, setStatus] = useState<"idle" | "capturing" | "done" | "error">("idle");

  const handleShare = useCallback(async () => {
    if (status === "capturing" || !viewShotRef.current) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setStatus("capturing");

    try {
      // Capture the card as a PNG temp file URI
      const uri = await viewShotRef.current.capture!();

      if (Platform.OS === "web") {
        // Web fallback: download the data URI as a file
        const link = document.createElement("a");
        link.href = uri;
        link.download = `cypher-roi-${Date.now()}.png`;
        link.click();
        setStatus("done");
        setTimeout(() => setStatus("idle"), 2000);
        return;
      }

      const isAvailable = await Sharing.isAvailableAsync();
      if (!isAvailable) {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 2000);
        return;
      }

      await Sharing.shareAsync(uri, {
        mimeType: "image/png",
        dialogTitle: "Share my Cypher ROI summary",
        UTI: "public.png",
      });

      setStatus("done");
      setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 2000);
    }
  }, [status]);

  const label =
    status === "capturing"
      ? "Generating…"
      : status === "done"
        ? "✓ Shared!"
        : status === "error"
          ? "Try again"
          : "↑ Share my results";

  return (
    <>
      {/* Off-screen card — positioned outside visible area for ViewShot capture */}
      <View style={offscreen.wrapper} pointerEvents="none" aria-hidden>
        <ViewShot
          ref={viewShotRef}
          options={{ format: "png", quality: 1, result: "tmpfile" }}
        >
          <ROIBrandedCard data={data} />
        </ViewShot>
      </View>

      <Pressable
        onPress={handleShare}
        disabled={status === "capturing"}
        style={({ pressed }) => [
          btn.base,
          pressed && btn.pressed,
          status === "capturing" && btn.disabled,
        ]}
      >
        {status === "capturing" ? (
          <ActivityIndicator size="small" color="#00B18F" />
        ) : null}
        <Text style={btn.label}>{label}</Text>
      </Pressable>
    </>
  );
}

const offscreen = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: -9999,
    top: -9999,
    opacity: 0,
  },
});

const btn = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1.5,
    borderColor: "rgba(0,177,143,0.5)",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 24,
    marginTop: 4,
  },
  pressed: {
    backgroundColor: "rgba(0,177,143,0.08)",
  },
  disabled: {
    opacity: 0.6,
  },
  label: {
    color: "#00B18F",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
});
