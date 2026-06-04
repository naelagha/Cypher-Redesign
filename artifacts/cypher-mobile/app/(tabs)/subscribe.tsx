import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import * as WebBrowser from "expo-web-browser";
import React, { useState, useMemo, useEffect, useRef, useCallback } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import {
  MACHINES,
  PLAN_TIERS,
  CAFE_PRICE_PER_DRINK,
  CAPSULE_PRICE_PER_DRINK,
  SUBSCRIPTION_URL,
  type MachineId,
  type PlanTier,
  type CurrentMethod,
} from "@/constants/plans";
import ShareROIButton from "@/components/ROIShareCard";

function Stepper({
  value,
  min,
  max,
  onDecrement,
  onIncrement,
}: {
  value: number;
  min: number;
  max: number;
  onDecrement: () => void;
  onIncrement: () => void;
}) {
  const colors = useColors();
  return (
    <View style={stepperStyles.row}>
      <Pressable
        style={[
          stepperStyles.btn,
          { backgroundColor: colors.muted, borderColor: colors.border },
          value <= min && stepperStyles.btnDisabled,
        ]}
        onPress={onDecrement}
        disabled={value <= min}
      >
        <Text style={[stepperStyles.btnText, { color: colors.foreground }]}>
          −
        </Text>
      </Pressable>
      <Text style={[stepperStyles.value, { color: colors.foreground }]}>
        {value}
      </Text>
      <Pressable
        style={[
          stepperStyles.btn,
          { backgroundColor: colors.muted, borderColor: colors.border },
          value >= max && stepperStyles.btnDisabled,
        ]}
        onPress={onIncrement}
        disabled={value >= max}
      >
        <Text style={[stepperStyles.btnText, { color: colors.foreground }]}>
          +
        </Text>
      </Pressable>
    </View>
  );
}

const stepperStyles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 16 },
  btn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  btnDisabled: { opacity: 0.3 },
  btnText: { fontSize: 20, fontWeight: "300" as const, lineHeight: 24 },
  value: { fontSize: 28, fontWeight: "700" as const, minWidth: 40, textAlign: "center" },
});

function ToggleGroup<T extends string>({
  options,
  value,
  onChange,
  renderLabel,
  renderSub,
}: {
  options: T[];
  value: T;
  onChange: (v: T) => void;
  renderLabel: (v: T) => string;
  renderSub?: (v: T) => string;
}) {
  const colors = useColors();
  const reducedMotion = useReducedMotion();
  return (
    <View style={toggleStyles.row}>
      {options.map((opt) => (
        <Pressable
          key={opt}
          style={[
            toggleStyles.btn,
            {
              backgroundColor:
                value === opt ? colors.primary : colors.muted,
              borderColor: value === opt ? colors.primary : colors.border,
              flex: 1,
            },
          ]}
          onPress={() => {
            if (opt !== value && Platform.OS !== "web" && !reducedMotion) {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }
            onChange(opt);
          }}
        >
          <Text
            style={[
              toggleStyles.label,
              {
                color:
                  value === opt ? colors.primaryForeground : colors.foreground,
              },
            ]}
          >
            {renderLabel(opt)}
          </Text>
          {renderSub && (
            <Text
              style={[
                toggleStyles.sub,
                {
                  color:
                    value === opt
                      ? "rgba(255,255,255,0.7)"
                      : colors.mutedForeground,
                },
              ]}
            >
              {renderSub(opt)}
            </Text>
          )}
        </Pressable>
      ))}
    </View>
  );
}

const toggleStyles = StyleSheet.create({
  row: { flexDirection: "row", gap: 8 },
  btn: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1.5,
    alignItems: "center",
  },
  label: { fontSize: 13, fontWeight: "700" as const, letterSpacing: 0.3 },
  sub: { fontSize: 10, marginTop: 2 },
});

export default function SubscribeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topInset = Platform.OS === "web" ? 67 : insets.top;
  const reducedMotion = useReducedMotion();

  const hapticDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lightHaptic = useCallback(() => {
    if (Platform.OS === "web" || reducedMotion) return;
    if (hapticDebounceRef.current) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    hapticDebounceRef.current = setTimeout(() => {
      hapticDebounceRef.current = null;
    }, 50);
  }, [reducedMotion]);

  const [drinksPerDay, setDrinksPerDay] = useState(3);
  const [method, setMethod] = useState<CurrentMethod>("cafe");
  const [machineId, setMachineId] = useState<MachineId>("jl05");
  const [planTier, setPlanTier] = useState<PlanTier>("discovery");

  useEffect(() => {
    AsyncStorage.getItem("@cypher/calculator_settings")
      .then((raw) => {
        if (!raw) return;
        const saved = JSON.parse(raw) as {
          drinksPerDay?: number;
          method?: CurrentMethod;
          machineId?: MachineId;
          planTier?: PlanTier;
        };
        if (typeof saved.drinksPerDay === "number") setDrinksPerDay(saved.drinksPerDay);
        if (saved.method === "cafe" || saved.method === "capsules") setMethod(saved.method);
        if (MACHINES.some((m) => m.id === saved.machineId)) setMachineId(saved.machineId!);
        if (["taster", "discovery", "mastery"].includes(saved.planTier ?? "")) setPlanTier(saved.planTier!);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(
      "@cypher/calculator_settings",
      JSON.stringify({ drinksPerDay, method, machineId, planTier })
    ).catch(() => {});
  }, [drinksPerDay, method, machineId, planTier]);

  const machine = MACHINES.find((m) => m.id === machineId)!;
  const subscriptionCost = machine.monthlyPlans[planTier];

  const { monthlySavings, breakEvenMonths, currentMonthlyCost } =
    useMemo(() => {
      const monthlyDrinks = drinksPerDay * 30;
      const pricePerDrink =
        method === "cafe" ? CAFE_PRICE_PER_DRINK : CAPSULE_PRICE_PER_DRINK;
      const currentCost = monthlyDrinks * pricePerDrink;
      const savings = currentCost - subscriptionCost;
      const breakEven =
        savings > 0 ? machine.price / savings : null;
      return {
        currentMonthlyCost: currentCost,
        monthlySavings: savings,
        breakEvenMonths: breakEven,
      };
    }, [drinksPerDay, method, subscriptionCost, machine.price]);

  const savingsPositive = monthlySavings > 0;

  const handleSubscribe = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await WebBrowser.openBrowserAsync(SUBSCRIPTION_URL);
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
          Subscribe
        </Text>
        <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>
          Calculate your savings
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          {
            paddingBottom:
              Platform.OS === "web" ? 34 + 84 + 24 : insets.bottom + 100,
          },
        ]}
      >
        {/* Drinks per day */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            CUPS PER DAY
          </Text>
          <View style={styles.stepperRow}>
            <Stepper
              value={drinksPerDay}
              min={1}
              max={20}
              onDecrement={() => {
                lightHaptic();
                setDrinksPerDay((v) => Math.max(1, v - 1));
              }}
              onIncrement={() => {
                lightHaptic();
                setDrinksPerDay((v) => Math.min(20, v + 1));
              }}
            />
            <Text style={[styles.stepperHint, { color: colors.mutedForeground }]}>
              {drinksPerDay * 30} cups/mo
            </Text>
          </View>
        </View>

        {/* Current method */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            CURRENTLY BUYING FROM
          </Text>
          <ToggleGroup<CurrentMethod>
            options={["cafe", "capsules"]}
            value={method}
            onChange={setMethod}
            renderLabel={(v) => (v === "cafe" ? "Café" : "Capsules")}
            renderSub={(v) =>
              v === "cafe"
                ? `AED ${CAFE_PRICE_PER_DRINK}/cup`
                : `AED ${CAPSULE_PRICE_PER_DRINK}/cup`
            }
          />
        </View>

        {/* Machine */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            MACHINE
          </Text>
          <ToggleGroup<MachineId>
            options={["jl05", "jl10"]}
            value={machineId}
            onChange={setMachineId}
            renderLabel={(v) => MACHINES.find((m) => m.id === v)!.name}
            renderSub={(v) => {
              const m = MACHINES.find((mx) => mx.id === v)!;
              return `AED ${m.price.toLocaleString()}`;
            }}
          />
        </View>

        {/* Plan */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            SUBSCRIPTION PLAN
          </Text>
          <ToggleGroup<PlanTier>
            options={["taster", "discovery", "mastery"]}
            value={planTier}
            onChange={setPlanTier}
            renderLabel={(v) =>
              PLAN_TIERS.find((p) => p.id === v)!.label
            }
            renderSub={(v) =>
              `AED ${machine.monthlyPlans[v].toLocaleString()}/mo`
            }
          />
        </View>

        {/* Results */}
        <View style={styles.results}>
          {/* Current spend */}
          <View
            style={[styles.resultCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Text style={[styles.resultLabel, { color: colors.mutedForeground }]}>
              CURRENT SPEND
            </Text>
            <Text style={[styles.resultValue, { color: colors.foreground }]}>
              AED {Math.round(currentMonthlyCost).toLocaleString()}
            </Text>
            <Text style={[styles.resultSub, { color: colors.mutedForeground }]}>
              /month
            </Text>
          </View>

          {/* Monthly savings */}
          <View
            style={[
              styles.resultCard,
              {
                backgroundColor: savingsPositive
                  ? colors.primary
                  : colors.card,
                borderColor: savingsPositive ? colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.resultLabel,
                {
                  color: savingsPositive
                    ? "rgba(255,255,255,0.75)"
                    : colors.mutedForeground,
                },
              ]}
            >
              MONTHLY SAVINGS
            </Text>
            <Text
              style={[
                styles.resultValue,
                {
                  color: savingsPositive ? "#fff" : colors.destructive,
                },
              ]}
            >
              {savingsPositive ? "+" : ""}AED{" "}
              {Math.round(Math.abs(monthlySavings)).toLocaleString()}
            </Text>
            <Text
              style={[
                styles.resultSub,
                {
                  color: savingsPositive
                    ? "rgba(255,255,255,0.65)"
                    : colors.mutedForeground,
                },
              ]}
            >
              /month vs {method === "cafe" ? "café" : "capsules"}
            </Text>
          </View>

          {/* Break-even */}
          <View
            style={[styles.resultCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Text style={[styles.resultLabel, { color: colors.mutedForeground }]}>
              BREAK-EVEN
            </Text>
            <Text style={[styles.resultValue, { color: colors.accent }]}>
              {breakEvenMonths !== null
                ? `${breakEvenMonths.toFixed(1)}`
                : "—"}
            </Text>
            <Text style={[styles.resultSub, { color: colors.mutedForeground }]}>
              {breakEvenMonths !== null ? "months" : "no savings"}
            </Text>
          </View>

          {/* Annual savings */}
          <View
            style={[styles.resultCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Text style={[styles.resultLabel, { color: colors.mutedForeground }]}>
              ANNUAL SAVINGS
            </Text>
            <Text style={[styles.resultValue, { color: colors.foreground }]}>
              {savingsPositive
                ? `AED ${Math.round(monthlySavings * 12).toLocaleString()}`
                : "—"}
            </Text>
            <Text style={[styles.resultSub, { color: colors.mutedForeground }]}>
              per year
            </Text>
          </View>
        </View>

        {/* Share results */}
        <ShareROIButton
          data={{
            monthlySavings,
            annualSavings: monthlySavings * 12,
            currentMonthlyCost,
            subscriptionCost,
            drinksPerDay,
            method,
            planLabel: PLAN_TIERS.find((p) => p.id === planTier)!.label,
            machineName: machine.name,
            breakEvenMonths,
          }}
        />

        {/* CTA */}
        <Pressable onPress={handleSubscribe} style={styles.ctaWrapper}>
          <LinearGradient
            colors={["#00B18F", "#009478"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.cta}
          >
            <Text style={styles.ctaText}>START SUBSCRIPTION →</Text>
          </LinearGradient>
        </Pressable>
        <Text
          style={[styles.ctaDisclaimer, { color: colors.mutedForeground }]}
        >
          Machine included · Cancel anytime · Free delivery
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 34,
    fontFamily: "CormorantGaramond_700Bold",
    letterSpacing: 0,
  },
  headerSub: {
    fontSize: 13,
    marginTop: 2,
  },
  scroll: {
    padding: 16,
    gap: 12,
  },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  label: {
    fontSize: 10,
    fontWeight: "700" as const,
    letterSpacing: 1.2,
  },
  stepperRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  stepperHint: {
    fontSize: 13,
    fontWeight: "500" as const,
  },
  results: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 4,
  },
  resultCard: {
    flex: 1,
    minWidth: "45%",
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    gap: 4,
  },
  resultLabel: {
    fontSize: 9,
    fontWeight: "700" as const,
    letterSpacing: 1,
  },
  resultValue: {
    fontSize: 24,
    fontFamily: "CormorantGaramond_700Bold",
    letterSpacing: 0,
  },
  resultSub: {
    fontSize: 11,
  },
  ctaWrapper: {
    marginTop: 8,
    borderRadius: 8,
    overflow: "hidden",
  },
  cta: {
    paddingVertical: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700" as const,
    letterSpacing: 1,
  },
  ctaDisclaimer: {
    textAlign: "center",
    fontSize: 12,
    marginTop: 8,
  },
});
