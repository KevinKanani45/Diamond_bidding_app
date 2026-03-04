import React, { useEffect, useRef, ReactNode } from 'react';
import { Animated, Modal, View, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { slideInFromBottom, slideOutToBottom, ANIMATION_TIMINGS } from '../../theme/animations';
import { useTheme } from '../../context/ThemeContext';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface SlideModalProps {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
}

export const SlideModal: React.FC<SlideModalProps> = ({
  visible,
  onClose,
  children,
}) => {
  const { theme } = useTheme();
  const slideAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;

  useEffect(() => {
    if (visible) {
      slideInFromBottom(slideAnim, ANIMATION_TIMINGS.normal).start();
    } else {
      slideOutToBottom(slideAnim, SCREEN_HEIGHT, ANIMATION_TIMINGS.fast).start();
    }
  }, [visible, slideAnim]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={onClose}
        />
        <Animated.View
          style={[
            styles.modalContent,
            {
              backgroundColor: theme.surface,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: 200,
    maxHeight: SCREEN_HEIGHT * 0.9,
  },
});