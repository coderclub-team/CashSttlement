import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { View, Pressable, useWindowDimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  runOnJS,
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { SidebarContent } from "./sidebar";
import { useTheme } from "@/packages/theme";

interface SidebarContextValue {
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const SidebarContext = createContext<SidebarContextValue>({
  isOpen: false,
  openDrawer: () => {},
  closeDrawer: () => {},
});

export function useDrawer() {
  return useContext(SidebarContext);
}

const DRAWER_WIDTH = 280;
const ANIMATION_DURATION = 300;

export function AppSidebar({ children }: { children: React.ReactNode }) {
  const { resolved } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const { width } = useWindowDimensions();

  const progress = useSharedValue(0);

  const openDrawer = useCallback(() => {
    setIsOpen(true);
    progress.value = withTiming(1, { duration: ANIMATION_DURATION });
  }, [progress]);

  const closeDrawer = useCallback(() => {
    progress.value = withTiming(0, { duration: ANIMATION_DURATION }, (finished) => {
      if (finished) {
        runOnJS(setIsOpen)(false);
      }
    });
  }, [progress]);

  useEffect(() => {
    if (isOpen) {
      progress.value = withTiming(1, { duration: ANIMATION_DURATION });
    }
  }, [isOpen, progress]);

  const drawerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: interpolate(progress.value, [0, 1], [-DRAWER_WIDTH, 0]) }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0, 0.5]),
    pointerEvents: progress.value > 0 ? "auto" : "none",
  }));

  const tapGesture = Gesture.Tap()
    .onEnd(() => {
      runOnJS(closeDrawer)();
    });

  const swipeGesture = Gesture.Pan()
    .onUpdate((e) => {
      if (e.translationX < 0) {
        progress.value = Math.max(0, 1 + e.translationX / DRAWER_WIDTH);
      }
    })
    .onEnd((e) => {
      if (e.translationX < -DRAWER_WIDTH * 0.3) {
        runOnJS(closeDrawer)();
      } else {
        progress.value = withTiming(1, { duration: ANIMATION_DURATION });
      }
    });

  const composedGestures = Gesture.Race(swipeGesture, tapGesture);

  return (
    <SidebarContext.Provider value={{ isOpen, openDrawer, closeDrawer }}>
      <View style={{ flex: 1 }}>
        {children}

        {isOpen && (
          <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 50 }}>
            <GestureDetector gesture={tapGesture}>
              <Animated.View
                style={[
                  {
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: resolved === 'dark' ? '#171313' : 'rgba(0,0,0,0.5)',
                  },
                  backdropStyle,
                ]}
              />
            </GestureDetector>

            <GestureDetector gesture={composedGestures}>
              <Animated.View
                style={[
                  {
                    position: "absolute",
                    top: 0,
                    left: 0,
                    bottom: 0,
                    width: DRAWER_WIDTH,
                    zIndex: 51,
                    backgroundColor: resolved === 'dark' ? '#0a0908' : '#FFF7E6',
                  },
                  drawerStyle,
                ]}
              >
                <SidebarContent onClose={closeDrawer} />
              </Animated.View>
            </GestureDetector>
          </View>
        )}
      </View>
    </SidebarContext.Provider>
  );
}
