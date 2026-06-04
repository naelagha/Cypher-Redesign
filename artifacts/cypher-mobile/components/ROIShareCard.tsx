import React, { useRef, useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  Modal,
  Platform,
  ScrollView,
  Share,
} from "react-native";
import ViewShot, { type ViewShotRef } from "react-native-view-shot";
import * as Sharing from "expo-sharing";
import * as Haptics from "expo-haptics";
import * as MediaLibrary from "expo-media-library";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedReaction,
  withSpring,
  withTiming,
  withDelay,
  runOnJS,
  useReducedMotion,
} from "react-native-reanimated";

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

// ─── Count-up hook ────────────────────────────────────────────────────────────

function useCountUp(
  target: number,
  delayMs: number,
  durationMs: number,
  shouldAnimate: boolean,
  onComplete?: () => void,
): number {
  const reduceMotion = useReducedMotion();
  const sv = useSharedValue(shouldAnimate && !reduceMotion ? 0 : target);
  const [display, setDisplay] = useState(
    shouldAnimate && !reduceMotion ? 0 : target,
  );

  useAnimatedReaction(
    () => sv.value,
    (val) => {
      runOnJS(setDisplay)(Math.round(val));
    },
  );

  useEffect(() => {
    if (!shouldAnimate || reduceMotion) {
      sv.value = target;
      return;
    }
    sv.value = 0;
    const handleFinished = onComplete
      ? (finished?: boolean) => {
          "worklet";
          if (finished) runOnJS(onComplete)();
        }
      : undefined;
    sv.value = withDelay(
      delayMs,
      withTiming(target, { duration: durationMs }, handleFinished),
    );
  }, [target, shouldAnimate, reduceMotion]);

  return display;
}

// ─── Branded Card (captured by ViewShot) ─────────────────────────────────────

export function ROIBrandedCard({
  data,
  shouldAnimate = false,
  onHeroComplete,
}: {
  data: ROICardData;
  shouldAnimate?: boolean;
  onHeroComplete?: () => void;
}) {
  const isPositive = data.monthlySavings > 0;

  const annualDisplay = useCountUp(data.annualSavings, 80, 400, shouldAnimate, onHeroComplete);
  const monthlyDisplay = useCountUp(data.monthlySavings, 120, 380, shouldAnimate);
  const planDisplay = useCountUp(data.subscriptionCost, 120, 380, shouldAnimate);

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
        {fmtAed(annualDisplay)}
      </Text>
      <Text style={card.heroSub}>saved on coffee per year</Text>

      {/* Stat row */}
      <View style={card.statRow}>
        <View style={card.statBox}>
          <Text style={card.statLabel}>MONTHLY SAVING</Text>
          <Text style={[card.statValue, { color: "#00B18F" }]}>
            {isPositive ? "+" : ""}
            {fmtAed(monthlyDisplay)}
          </Text>
        </View>
        <View style={card.statBox}>
          <Text style={card.statLabel}>CYPHER PLAN</Text>
          <Text style={card.statValue}>{fmtAed(planDisplay)}/mo</Text>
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

// ─── Preview Modal ─────────────────────────────────────────────────────────────

type SaveStatus = "idle" | "saving" | "saved" | "denied" | "error";

interface PreviewModalProps {
  visible: boolean;
  data: ROICardData;
  onClose: () => void;
  onShare: () => Promise<void>;
  shareStatus: "idle" | "capturing" | "done" | "error";
  onSaveToPhotos: () => Promise<void>;
  saveStatus: SaveStatus;
}

function PreviewModal({
  visible,
  data,
  onClose,
  onShare,
  shareStatus,
  onSaveToPhotos,
  saveStatus,
}: PreviewModalProps) {
  const insets = useSafeAreaInsets();
  const reduceMotion = useReducedMotion();

  // ── Haptic pulse when the hero number finishes counting up ────────────────
  const handleHeroComplete = useCallback(() => {
    if (reduceMotion || Platform.OS === "web") return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, [reduceMotion]);

  // ── Increment animKey each time the modal opens OR when data changes while
  // the modal is already open, so ROIBrandedCard remounts with fresh
  // useSharedValue(0) state and the count-up replays with the new values.
  const [animKey, setAnimKey] = useState(0);
  const serializedData = JSON.stringify(data);
  useEffect(() => {
    if (visible) {
      setAnimKey((k) => k + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, serializedData]);

  // ── Card spring-in animation ──────────────────────────────────────────────
  const cardScale = useSharedValue(0.88);
  const cardOpacity = useSharedValue(0);

  const cardAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cardScale.value }],
    opacity: cardOpacity.value,
  }));

  useEffect(() => {
    if (visible) {
      cardScale.value = 0.88;
      cardOpacity.value = 0;
      // Slight delay lets the bottom sheet complete its slide before the card pops in
      cardScale.value = withDelay(80, withSpring(1, { damping: 14, stiffness: 220 }));
      cardOpacity.value = withDelay(80, withTiming(1, { duration: 200 }));
    } else {
      cardScale.value = 0.88;
      cardOpacity.value = 0;
    }
  }, [visible]);

  const shareLabel =
    shareStatus === "capturing"
      ? "Generating…"
      : shareStatus === "done"
        ? "✓ Shared!"
        : shareStatus === "error"
          ? "Try again"
          : "Share";

  const saveLabel =
    saveStatus === "saving"
      ? "Saving…"
      : saveStatus === "saved"
        ? "✓ Saved!"
        : saveStatus === "denied"
          ? "Permission denied"
          : saveStatus === "error"
            ? "Try again"
            : "Save to Photos";

  const isSaveDisabled = saveStatus === "saving";
  const isShareDisabled = shareStatus === "capturing";

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable style={modal.backdrop} onPress={onClose}>
        <Pressable
          style={[modal.sheet, { paddingBottom: Math.max(insets.bottom, 24) }]}
          onPress={() => {}}
        >
          {/* Handle bar */}
          <View style={modal.handle} />

          <Text style={modal.title}>Your Share Card</Text>
          <Text style={modal.subtitle}>Here's what you'll share</Text>

          {/* Card preview — scrollable on small screens */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={modal.cardScroll}
            scrollEnabled={false}
          >
            <Animated.View style={cardAnimStyle}>
              <ROIBrandedCard key={animKey} data={data} shouldAnimate={visible} onHeroComplete={handleHeroComplete} />
            </Animated.View>
          </ScrollView>

          {/* Primary actions: Save to Photos + Share (native only) */}
          {Platform.OS !== "web" && (
            <View style={modal.actions}>
              <Pressable
                style={({ pressed }) => [
                  modal.saveBtn,
                  pressed && modal.saveBtnPressed,
                  isSaveDisabled && modal.saveBtnDisabled,
                ]}
                onPress={onSaveToPhotos}
                disabled={isSaveDisabled}
              >
                {saveStatus === "saving" ? (
                  <ActivityIndicator size="small" color="#C8A96E" />
                ) : null}
                <Text style={modal.saveBtnLabel}>{saveLabel}</Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  modal.shareBtn,
                  pressed && modal.shareBtnPressed,
                  isShareDisabled && modal.shareBtnDisabled,
                ]}
                onPress={onShare}
                disabled={isShareDisabled}
              >
                {shareStatus === "capturing" ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : null}
                <Text style={modal.shareBtnLabel}>{shareLabel}</Text>
              </Pressable>
            </View>
          )}

          {/* Web: single share/download button */}
          {Platform.OS === "web" && (
            <View style={modal.actionsWeb}>
              <Pressable
                style={({ pressed }) => [
                  modal.shareBtn,
                  { flex: 0, paddingHorizontal: 32 },
                  pressed && modal.shareBtnPressed,
                  isShareDisabled && modal.shareBtnDisabled,
                ]}
                onPress={onShare}
                disabled={isShareDisabled}
              >
                {shareStatus === "capturing" ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : null}
                <Text style={modal.shareBtnLabel}>{shareLabel}</Text>
              </Pressable>
            </View>
          )}

          {/* Cancel */}
          <View style={modal.cancelRow}>
            <Pressable
              style={({ pressed }) => [modal.cancelBtn, pressed && modal.cancelPressed]}
              onPress={onClose}
            >
              <Text style={modal.cancelLabel}>Cancel</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const modal = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.72)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "#141414",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 12,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.18)",
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 0.2,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: "#888",
    marginBottom: 24,
  },
  cardScroll: {
    alignItems: "center",
    justifyContent: "center",
  },
  actions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 28,
    width: "100%",
  },
  actionsWeb: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 28,
    width: "100%",
  },
  saveBtn: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 10,
    backgroundColor: "rgba(200,169,110,0.12)",
    borderWidth: 1.5,
    borderColor: "rgba(200,169,110,0.4)",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  saveBtnPressed: {
    backgroundColor: "rgba(200,169,110,0.2)",
  },
  saveBtnDisabled: {
    opacity: 0.55,
  },
  saveBtnLabel: {
    color: "#C8A96E",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  cancelRow: {
    marginTop: 10,
    width: "100%",
  },
  cancelBtn: {
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  cancelPressed: {
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  cancelLabel: {
    color: "#aaa",
    fontSize: 14,
    fontWeight: "600",
  },
  shareBtn: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 10,
    backgroundColor: "#00B18F",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  shareBtnPressed: {
    backgroundColor: "#009478",
  },
  shareBtnDisabled: {
    opacity: 0.65,
  },
  shareBtnLabel: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});

// ─── Share Button ─────────────────────────────────────────────────────────────

interface ShareROIButtonProps {
  data: ROICardData;
}

export default function ShareROIButton({ data }: ShareROIButtonProps) {
  const viewShotRef = useRef<ViewShotRef>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [shareStatus, setShareStatus] = useState<"idle" | "capturing" | "done" | "error">("idle");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const reduceMotion = useReducedMotion();

  const openPreview = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setShareStatus("idle");
    setSaveStatus("idle");
    setPreviewOpen(true);
  }, []);

  const closePreview = useCallback(() => {
    setPreviewOpen(false);
    setShareStatus("idle");
    setSaveStatus("idle");
  }, []);

  const captureImage = useCallback(async (): Promise<string> => {
    if (!viewShotRef.current?.capture) throw new Error("ViewShot not ready");
    return viewShotRef.current.capture();
  }, []);

  const handleShare = useCallback(async () => {
    if (shareStatus === "capturing" || !viewShotRef.current) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setShareStatus("capturing");

    try {
      const uri = await captureImage();

      if (Platform.OS === "web") {
        const link = document.createElement("a");
        link.href = uri;
        link.download = `cypher-roi-${Date.now()}.png`;
        link.click();
        setShareStatus("done");
        setTimeout(() => {
          setPreviewOpen(false);
          setShareStatus("idle");
        }, 1500);
        return;
      }

      if (Platform.OS === "ios") {
        // iOS: Share.share returns {action} so we can distinguish a completed
        // share (sharedAction) from a cancel (dismissedAction) — only pulse on success.
        const result = await Share.share({ url: uri });
        if (result.action === Share.sharedAction && !reduceMotion) {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
      } else {
        // Android: expo-sharing handles file→content URI conversion; the Android
        // Share API provides no reliable completion signal, so we skip the haptic
        // rather than fire it on every dismiss.
        const isAvailable = await Sharing.isAvailableAsync();
        if (!isAvailable) {
          setShareStatus("error");
          return;
        }
        await Sharing.shareAsync(uri, {
          mimeType: "image/png",
          dialogTitle: "Share my Cypher ROI summary",
        });
      }

      setShareStatus("done");
      setTimeout(() => {
        setPreviewOpen(false);
        setShareStatus("idle");
      }, 1500);
    } catch {
      setShareStatus("error");
    }
  }, [shareStatus, captureImage, reduceMotion]);

  const handleSaveToPhotos = useCallback(async () => {
    if (saveStatus === "saving") return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSaveStatus("saving");

    try {
      const uri = await captureImage();

      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== "granted") {
        setSaveStatus("denied");
        if (!reduceMotion) {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        }
        setTimeout(() => setSaveStatus("idle"), 2500);
        return;
      }

      await MediaLibrary.saveToLibraryAsync(uri);

      setSaveStatus("saved");
      if (!reduceMotion) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      setTimeout(() => {
        setSaveStatus("idle");
        setPreviewOpen(false);
      }, 1500);
    } catch {
      setSaveStatus("error");
      if (!reduceMotion) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
      setTimeout(() => setSaveStatus("idle"), 2000);
    }
  }, [saveStatus, captureImage, reduceMotion]);

  return (
    <>
      {/* Off-screen card for ViewShot capture — always mounted so ref is ready */}
      {/* shouldAnimate is intentionally false here so the captured image has static numbers */}
      <View style={offscreen.wrapper} pointerEvents="none" aria-hidden>
        <ViewShot
          ref={viewShotRef}
          options={{ format: "png", quality: 1, result: "tmpfile" }}
        >
          <ROIBrandedCard data={data} shouldAnimate={false} />
        </ViewShot>
      </View>

      {/* Trigger button */}
      <Pressable
        onPress={openPreview}
        style={({ pressed }) => [btn.base, pressed && btn.pressed]}
      >
        <Text style={btn.label}>↑ Share my results</Text>
      </Pressable>

      {/* Preview modal */}
      <PreviewModal
        visible={previewOpen}
        data={data}
        onClose={closePreview}
        onShare={handleShare}
        shareStatus={shareStatus}
        onSaveToPhotos={handleSaveToPhotos}
        saveStatus={saveStatus}
      />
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
  label: {
    color: "#00B18F",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
});
