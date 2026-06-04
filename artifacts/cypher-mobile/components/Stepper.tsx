import * as Haptics from "expo-haptics";
import React, { useRef } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface StepperProps {
  value: number;
  min: number;
  max: number;
  onDecrement: () => void;
  onIncrement: () => void;
}

function useStepperButton(disabled: boolean) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);
  const reducedMotion = useReducedMotion();
  const hapticDebounce = useRef<ReturnType<typeof setTimeout> | null>(null);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const fireHaptic = () => {
    if (Platform.OS === "web" || reducedMotion || disabled) return;
    if (hapticDebounce.current) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    hapticDebounce.current = setTimeout(() => {
      hapticDebounce.current = null;
    }, 50);
  };

  const onPressIn = () => {
    if (disabled) return;
    if (!reducedMotion) {
      scale.value = withSpring(0.85, { damping: 15, stiffness: 400 });
      opacity.value = withSpring(0.65, { damping: 15, stiffness: 400 });
    }
  };

  const onPressOut = () => {
    scale.value = withSpring(1, { damping: 12, stiffness: 300 });
    opacity.value = withSpring(1, { damping: 12, stiffness: 300 });
  };

  return { animatedStyle, fireHaptic, onPressIn, onPressOut };
}

export default function Stepper({
  value,
  min,
  max,
  onDecrement,
  onIncrement,
}: StepperProps) {
  const colors = useColors();

  const decDisabled = value <= min;
  const incDisabled = value >= max;

  const dec = useStepperButton(decDisabled);
  const inc = useStepperButton(incDisabled);

  return (
    <View style={styles.row}>
      <AnimatedPressable
        style={[
          styles.btn,
          { backgroundColor: colors.muted, borderColor: colors.border },
          decDisabled && styles.btnDisabled,
          dec.animatedStyle,
        ]}
        onPressIn={dec.onPressIn}
        onPressOut={dec.onPressOut}
        onPress={() => {
          dec.fireHaptic();
          onDecrement();
        }}
        disabled={decDisabled}
        hitSlop={8}
      >
        <Text style={[styles.btnText, { color: colors.foreground }]}>−</Text>
      </AnimatedPressable>

      <Text style={[styles.value, { color: colors.foreground }]}>{value}</Text>

      <AnimatedPressable
        style={[
          styles.btn,
          { backgroundColor: colors.muted, borderColor: colors.border },
          incDisabled && styles.btnDisabled,
          inc.animatedStyle,
        ]}
        onPressIn={inc.onPressIn}
        onPressOut={inc.onPressOut}
        onPress={() => {
          inc.fireHaptic();
          onIncrement();
        }}
        disabled={incDisabled}
        hitSlop={8}
      >
        <Text style={[styles.btnText, { color: colors.foreground }]}>+</Text>
      </AnimatedPressable>
    </View>
  );
}

const styles = StyleSheet.create({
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
  value: {
    fontSize: 28,
    fontWeight: "700" as const,
    minWidth: 40,
    textAlign: "center",
  },
});
