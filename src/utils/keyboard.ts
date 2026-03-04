import { Platform, KeyboardAvoidingViewProps } from 'react-native';

// Platform-specific keyboard behavior
export const getKeyboardBehavior = (): KeyboardAvoidingViewProps['behavior'] => {
  return Platform.OS === 'ios' ? 'padding' : 'height';
};

// Keyboard vertical offset
export const KEYBOARD_VERTICAL_OFFSET = Platform.select({
  ios: 0,
  android: 0,
});

// Keyboard animation config
export const KEYBOARD_ANIMATION_CONFIG = {
  duration: 250,
  easing: 'ease-out',
};

// Check if keyboard is visible (utility for components)
export const isKeyboardVisible = (keyboardHeight: number): boolean => {
  return keyboardHeight > 0;
};