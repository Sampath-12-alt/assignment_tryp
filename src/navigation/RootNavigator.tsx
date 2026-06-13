import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';
import { colors } from '../theme/colors';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Navigation architecture for shared element transitions.
 * 
 * Key decisions:
 * 
 * 1. Using `createNativeStackNavigator` (not JS stack) — required for
 *    react-native-reanimated's `sharedTransitionTag` to work.
 * 
 * 2. The base screen animation is 'fade' for Details — this creates a
 *    subtle background transition while the shared element (image) handles
 *    the main visual motion. Using 'slide_from_right' would fight the
 *    shared transition and break the illusion.
 * 
 * 3. `animationDuration: 300` — synced with the shared transition spring
 *    settle time (~300ms). If the fade finishes before the spring settles,
 *    there's a jarring moment. If it's longer, the background lingers.
 * 
 * 4. `contentStyle: backgroundColor 'transparent'` — prevents a white flash
 *    during transition. The shared element needs to be visible across both
 *    screens simultaneously.
 * 
 * 5. `gestureEnabled: true` — back swipe dismissal is expected. The shared
 *    transition automatically reverses on swipe back.
 * 
 * 6. `fullScreenGestureEnabled: true` — allows swiping back from anywhere,
 *    not just the left edge. This feels more natural for a content app.
 */
const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
        fullScreenGestureEnabled: true,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          animation: 'none',
        }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{
          // Fade lets the shared element be the star.
          // The background cross-fades while the image morphs.
          animation: 'fade',
          animationDuration: 300,
          // Prevent the default slide which fights the shared element
          gestureDirection: 'horizontal',
        }}
      />
    </Stack.Navigator>
  );
};

export default RootNavigator;
