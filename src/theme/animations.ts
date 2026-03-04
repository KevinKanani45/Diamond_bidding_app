import { Animated, Easing } from 'react-native';

// Animation timing constants
export const ANIMATION_TIMINGS = {
  fast: 200,
  normal: 300,
  slow: 500,
};

// Easing functions
export const EASING_FUNCTIONS = {
  ease: Easing.ease,
  easeIn: Easing.in(Easing.ease),
  easeOut: Easing.out(Easing.ease),
  easeInOut: Easing.inOut(Easing.ease),
  linear: Easing.linear,
  spring: Easing.elastic(1),
};

// Common animation configurations
export interface AnimationConfig {
  duration: number;
  easing: (value: number) => number;
  useNativeDriver: boolean;
}

export const DEFAULT_ANIMATION_CONFIG: AnimationConfig = {
  duration: ANIMATION_TIMINGS.normal,
  easing: EASING_FUNCTIONS.ease,
  useNativeDriver: true,
};

// Fade in animation
export const fadeIn = (
  animatedValue: Animated.Value,
  duration: number = ANIMATION_TIMINGS.normal
): Animated.CompositeAnimation => {
  return Animated.timing(animatedValue, {
    toValue: 1,
    duration,
    easing: EASING_FUNCTIONS.ease,
    useNativeDriver: true,
  });
};

// Fade out animation
export const fadeOut = (
  animatedValue: Animated.Value,
  duration: number = ANIMATION_TIMINGS.normal
): Animated.CompositeAnimation => {
  return Animated.timing(animatedValue, {
    toValue: 0,
    duration,
    easing: EASING_FUNCTIONS.ease,
    useNativeDriver: true,
  });
};

// Scale animation for button press
export const scalePress = (
  animatedValue: Animated.Value,
  toValue: number = 0.95
): Animated.CompositeAnimation => {
  return Animated.spring(animatedValue, {
    toValue,
    useNativeDriver: true,
    friction: 3,
    tension: 40,
  });
};

// Scale release animation
export const scaleRelease = (
  animatedValue: Animated.Value
): Animated.CompositeAnimation => {
  return Animated.spring(animatedValue, {
    toValue: 1,
    useNativeDriver: true,
    friction: 3,
    tension: 40,
  });
};

// Slide in from bottom
export const slideInFromBottom = (
  animatedValue: Animated.Value,
  duration: number = ANIMATION_TIMINGS.normal
): Animated.CompositeAnimation => {
  return Animated.timing(animatedValue, {
    toValue: 0,
    duration,
    easing: EASING_FUNCTIONS.easeOut,
    useNativeDriver: true,
  });
};

// Slide out to bottom
export const slideOutToBottom = (
  animatedValue: Animated.Value,
  toValue: number,
  duration: number = ANIMATION_TIMINGS.normal
): Animated.CompositeAnimation => {
  return Animated.timing(animatedValue, {
    toValue,
    duration,
    easing: EASING_FUNCTIONS.easeIn,
    useNativeDriver: true,
  });
};

// Shimmer animation for loading skeletons
export const shimmer = (
  animatedValue: Animated.Value,
  duration: number = 1500
): Animated.CompositeAnimation => {
  return Animated.loop(
    Animated.sequence([
      Animated.timing(animatedValue, {
        toValue: 1,
        duration,
        easing: EASING_FUNCTIONS.linear,
        useNativeDriver: true,
      }),
      Animated.timing(animatedValue, {
        toValue: 0,
        duration: 0,
        useNativeDriver: true,
      }),
    ])
  );
};

// Pulse animation
export const pulse = (
  animatedValue: Animated.Value,
  duration: number = 1000
): Animated.CompositeAnimation => {
  return Animated.loop(
    Animated.sequence([
      Animated.timing(animatedValue, {
        toValue: 1.1,
        duration: duration / 2,
        easing: EASING_FUNCTIONS.easeInOut,
        useNativeDriver: true,
      }),
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: duration / 2,
        easing: EASING_FUNCTIONS.easeInOut,
        useNativeDriver: true,
      }),
    ])
  );
};

// Rotate animation
export const rotate = (
  animatedValue: Animated.Value,
  duration: number = 1000
): Animated.CompositeAnimation => {
  return Animated.loop(
    Animated.timing(animatedValue, {
      toValue: 1,
      duration,
      easing: EASING_FUNCTIONS.linear,
      useNativeDriver: true,
    })
  );
};