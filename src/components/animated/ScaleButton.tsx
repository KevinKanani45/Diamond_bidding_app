import React, { useRef, ReactNode } from 'react';
import { Animated, TouchableOpacity, ViewStyle, GestureResponderEvent } from 'react-native';
import { scalePress, scaleRelease } from '../../theme/animations';

interface ScaleButtonProps {
  children: ReactNode;
  onPress: (event: GestureResponderEvent) => void;
  style?: ViewStyle;
  disabled?: boolean;
  activeScale?: number;
}

export const ScaleButton: React.FC<ScaleButtonProps> = ({
  children,
  onPress,
  style,
  disabled = false,
  activeScale = 0.95,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    scalePress(scaleAnim, activeScale).start();
  };

  const handlePressOut = () => {
    scaleRelease(scaleAnim).start();
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      activeOpacity={1}
    >
      <Animated.View
        style={[
          style,
          {
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {children}
      </Animated.View>
    </TouchableOpacity>
  );
};