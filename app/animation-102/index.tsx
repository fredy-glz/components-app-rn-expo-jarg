import { useRef } from "react";
import { Animated, PanResponder, StyleSheet } from "react-native";

import ThemedView from "@/presentation/shared/ThemedView";

const Animation102Screen = () => {
  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: Animated.event(
      [
        null,
        {
          dx: pan.x,
          dy: pan.y,
        },
      ],
      { useNativeDriver: false }
    ),
    onPanResponderRelease: () => {
      Animated.spring(pan, {
        toValue: { x: 0, y: 0 }, // Back to zero
        useNativeDriver: false,
      }).start();
    },
  });

  return (
    <ThemedView className="justify-center items-center flex-1">
      <Animated.View
        {...panResponder.panHandlers}
        style={[pan.getLayout(), styles.box]}
      />
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  box: {
    backgroundColor: "#ff0000",
    width: 80,
    height: 80,
    borderRadius: 4,
  },
});

export default Animation102Screen;
