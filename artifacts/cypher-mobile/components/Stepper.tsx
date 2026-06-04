import * as Haptics from "expo-haptics";
import React, { useEffect, useRef } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const AnimatedText = Animated.createAnimatedComponent(Text);

interface StepperProps {
  value: number;
  min: number;
  max: number;
  onDecrement: () => void;
  onIncrement: () => void;
  size?: "sm" | "md";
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
  size = "md",
}: StepperProps) {
  const colors = useColors();
  const sm = size === "sm";
  const reducedMotion = useReducedMotion();

  const valueScale = useSharedValue(1);
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    if (!reducedMotion) {
      valueScale.value = withSequence(
        withSpring(1.25, { damping: 8, stiffness: 500 }),
        withSpring(1, { damping: 10, stiffness: 300 }),
      );
    }
  }, [value]);

  const valueAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: valueScale.value }],
  }));

  const decDisabled = value <= min;
  const incDisabled = value >= max;

  const dec = useStepperButton(decDisabled);
  const inc = useStepperButton(incDisabled);

  const btnSize = sm ? 28 : 40;
  const btnRadius = btnSize / 2;
  const gap = sm ? 8 : 16;
  const btnFontSize = sm ? 16 : 20;
  const valueFontSize = sm ? 16 : 28;
  const valueMinWidth = sm ? 24 : 40;

  return (
    <View style={[styles.row, { gap }]}>
      <AnimatedPressable
        style={[
          styles.btn,
          {
            width: btnSize,
            height: btnSize,
            borderRadius: btnRadius,
            backgroundColor: colors.muted,
            borderColor: colors.border,
          },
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
        <Text style={[styles.btnText, { color: colors.foreground, fontSize: btnFontSize }]}>−</Text>
      </AnimatedPressable>

      <AnimatedText style={[styles.value, { color: colors.foreground, fontSize: valueFontSize, minWidth: valueMinWidth }, valueAnimatedStyle]}>{value}</AnimatedText>

      <AnimatedPressable
        style={[
          styles.btn,
          {
            width: btnSize,
            height: btnSize,
            borderRadius: btnRadius,
            backgroundColor: colors.muted,
            borderColor: colors.border,
          },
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
        <Text style={[styles.btnText, { color: colors.foreground, fontSize: btnFontSize }]}>+</Text>
      </AnimatedPressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center" },
  btn: {
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  btnDisabled: { opacity: 0.3 },
  btnText: { fontWeight: "300" as const, lineHeight: 24 },
  value: {
    fontWeight: "700" as const,
    textAlign: "center",
  },
});
