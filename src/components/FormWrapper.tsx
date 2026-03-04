import React, { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { getKeyboardBehavior, KEYBOARD_VERTICAL_OFFSET } from '../utils/keyboard';

interface FormWrapperProps {
  children: ReactNode;
  style?: ViewStyle;
  scrollEnabled?: boolean;
}

export const FormWrapper: React.FC<FormWrapperProps> = ({
  children,
  style,
  scrollEnabled = true,
}) => {
  const { theme } = useTheme();

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.safeArea, { backgroundColor: theme.background }]}
    >
      <KeyboardAvoidingView
        behavior={getKeyboardBehavior()}
        keyboardVerticalOffset={KEYBOARD_VERTICAL_OFFSET}
        style={styles.keyboardView}
      >
        {scrollEnabled ? (
          <ScrollView
            contentContainerStyle={[styles.scrollContent, style]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        ) : (
          <>{children}</>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});