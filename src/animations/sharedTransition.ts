import { SharedTransition, withSpring, withTiming, Easing } from 'react-native-reanimated';

/**
 * Shared Element Transition — The Core UX Feature
 * 
 * Design philosophy: The transition should feel like the card IS the details page,
 * just at a different scale. The user should never feel like they left the card —
 * the card expanded to reveal more.
 * 
 * Spring tuning rationale:
 * - damping: 22 → critically damped. No overshoot. The image settles exactly where
 *   it should be. Overshoot feels playful/decorative; we want purposeful.
 * - stiffness: 180 → responsive. The image starts moving immediately when tapped.
 *   Low stiffness = sluggish delay before motion. High = instant response.
 * - mass: 0.9 → near-default weight. Too light feels twitchy, too heavy feels slow.
 *   The image should feel like it has physical substance.
 * 
 * The border radius transition is slightly faster (stiffer) so corners sharpen
 * early in the animation — this prevents the "blobby" intermediate state that
 * breaks the illusion of a real surface expanding.
 */

const forwardSpring = {
  damping: 22,
  stiffness: 180,
  mass: 0.9,
};

const borderRadiusSpring = {
  damping: 26,
  stiffness: 220,
  mass: 0.7,
};

export const cardToHeroTransition = SharedTransition.custom((values) => {
  'worklet';
  return {
    height: withSpring(values.targetHeight, forwardSpring),
    width: withSpring(values.targetWidth, forwardSpring),
    originX: withSpring(values.targetOriginX, forwardSpring),
    originY: withSpring(values.targetOriginY, forwardSpring),
    borderRadius: withSpring(values.targetBorderRadius ?? 0, borderRadiusSpring),
  };
});

/**
 * Reverse transition (going back).
 * 
 * Slightly stiffer spring so the "closing" feels decisive.
 * Users expect going back to be faster than opening — it's a dismissal,
 * not an exploration. The image should contract quickly and cleanly.
 */
const reverseSpring = {
  damping: 24,
  stiffness: 200,
  mass: 0.85,
};

export const heroToCardTransition = SharedTransition.custom((values) => {
  'worklet';
  return {
    height: withSpring(values.targetHeight, reverseSpring),
    width: withSpring(values.targetWidth, reverseSpring),
    originX: withSpring(values.targetOriginX, reverseSpring),
    originY: withSpring(values.targetOriginY, reverseSpring),
    borderRadius: withSpring(values.targetBorderRadius ?? 16, {
      damping: 28,
      stiffness: 240,
      mass: 0.7,
    }),
  };
});

/**
 * Estimated transition settling time in ms.
 * Content animations should wait approximately this long before starting,
 * so they begin as the image is ~90% settled (not before, not long after).
 * 
 * With damping:22 / stiffness:180, the spring reaches 90% in ~200ms
 * and is visually settled by ~300ms.
 */
export const TRANSITION_SETTLE_MS = 200;

export { forwardSpring, reverseSpring };
