import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { 
  useSharedValue, useAnimatedStyle, withSpring, interpolateColor, runOnJS 
} from 'react-native-reanimated';

const SIZE = 90;
export const COLORS = {
  topLeft: '#6366f1', topRight: '#32D74B',
  bottomLeft: '#fb7185', bottomRight: '#facc15'
};

export const getColorForCoords = (x: number, y: number) => {
  if (y >= 0) return x >= 0 ? COLORS.topRight : COLORS.topLeft;
  return x >= 0 ? COLORS.bottomRight : COLORS.bottomLeft;
};

export const FocusController = ({ onRelease, disabled }: any) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const gesture = Gesture.Pan().enabled(!disabled)
    .onUpdate((e) => {
      translateX.value = e.translationX;
      translateY.value = e.translationY;
    })
    .onEnd(() => {
      runOnJS(onRelease)(Math.round(translateX.value), Math.round(-translateY.value));
      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
    });

  const animatedStyle = useAnimatedStyle(() => {
    const topRow = interpolateColor(translateX.value, [-100, 100], [COLORS.topLeft, COLORS.topRight]);
    const bottomRow = interpolateColor(translateX.value, [-100, 100], [COLORS.bottomLeft, COLORS.bottomRight]);
    const finalColor = interpolateColor(translateY.value, [-100, 100], [topRow, bottomRow]);
    return {
      transform: [{ translateX: translateX.value }, { translateY: translateY.value }],
      backgroundColor: finalColor,
      shadowColor: finalColor,
      opacity: disabled ? 0.4 : 1
    };
  });

  return (
    <View style={styles.container}>
      <View style={styles.axisV} /><View style={styles.axisH} />
      
      <Text style={[styles.label, { top: 15 }]}>DEEP FOCUS</Text>
      <Text style={[styles.label, { bottom: 15 }]}>CALM / REST</Text>
      <Text style={[styles.label, { right: 10, top: '50%', transform: [{rotate: '90deg'}] }]}>ENERGY</Text>
      <Text style={[styles.label, { left: 10, top: '50%', transform: [{rotate: '-90deg'}] }]}>LOW E.</Text>

      <GestureDetector gesture={gesture}>
        <Animated.View style={[styles.circle, animatedStyle]} />
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { height: 380, width: '100%', backgroundColor: '#050505', borderRadius: 40, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#151515', overflow: 'hidden' },
  axisV: { position: 'absolute', width: 1, height: '100%', backgroundColor: '#111' },
  axisH: { position: 'absolute', width: '100%', height: 1, backgroundColor: '#111' },
  label: { position: 'absolute', color: '#333', fontSize: 10, fontWeight: 'bold' },
  circle: { width: SIZE, height: SIZE, borderRadius: SIZE / 2, elevation: 20, shadowRadius: 20, shadowOpacity: 0.8 }
});