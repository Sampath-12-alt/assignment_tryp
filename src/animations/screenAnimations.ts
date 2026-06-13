import {
  FadeInDown,
  FadeInUp,
  FadeIn,
} from 'react-native-reanimated';
import { TRANSITION_SETTLE_MS } from './sharedTransition';

/**
 * Details Screen Content Animations
 * 
 * Design philosophy: Content should appear to "grow out" from the card.
 * The image lands first (shared transition), then content unfolds beneath it.
 * 
 * Timing is synced to the shared transition's settle time:
 * - Content starts appearing at ~TRANSITION_SETTLE_MS (when image is 90% settled)
 * - Each layer adds a small offset (60-80ms) for a natural cascade
 * - The cascade should feel like water flowing down, not popcorn popping
 * 
 * Spring config rationale:
 * - damping: 24 → no bounce. Content settling should be invisible.
 * - stiffness: 160 → fast enough to not feel delayed
 * - The slide distance is small (8-12px). Large slides feel dramatic/decorative.
 *   Small slides feel like the content was always there, just hidden.
 */

// Base delay: wait for the image to be ~90% settled
const BASE_DELAY = TRANSITION_SETTLE_MS;
const STAGGER = 60; // ms between each content layer

export const detailsAnimations = {
  /** Header bar — appears immediately so user can navigate back */
  backButton: FadeIn.delay(50).duration(200),

  /** Tab bar — reveals as image lands */
  title: FadeIn.delay(BASE_DELAY)
    .duration(280)
    .springify()
    .damping(24)
    .stiffness(160),

  /** Route + metadata row — first content block after tabs */
  locationRating: FadeInDown.delay(BASE_DELAY + STAGGER)
    .springify()
    .damping(24)
    .stiffness(160)
    .withInitialValues({ transform: [{ translateY: 8 }], opacity: 0 }),

  /** Description text */
  description: FadeInDown.delay(BASE_DELAY + STAGGER * 2)
    .springify()
    .damping(24)
    .stiffness(140)
    .withInitialValues({ transform: [{ translateY: 10 }], opacity: 0 }),

  /** Highlight chips */
  highlights: FadeInDown.delay(BASE_DELAY + STAGGER * 3)
    .springify()
    .damping(24)
    .stiffness(140)
    .withInitialValues({ transform: [{ translateY: 10 }], opacity: 0 }),

  /** Inclusions list */
  inclusions: FadeInDown.delay(BASE_DELAY + STAGGER * 4)
    .springify()
    .damping(24)
    .stiffness(140)
    .withInitialValues({ transform: [{ translateY: 12 }], opacity: 0 }),

  /** Price in bottom bar — should feel like the card price "stayed" */
  price: FadeIn.delay(BASE_DELAY + STAGGER)
    .duration(250),

  /** Book button — last thing, slides up gently from the bottom edge */
  bookButton: FadeInUp.delay(BASE_DELAY + STAGGER * 2)
    .springify()
    .damping(26)
    .stiffness(160)
    .withInitialValues({ transform: [{ translateY: 6 }], opacity: 0 }),
};

/**
 * Home screen entering animations.
 * These are purely cosmetic — they make the initial load feel polished
 * but don't serve the same UX purpose as the shared transition.
 */
export const homeAnimations = {
  searchBar: FadeInDown.delay(100)
    .duration(400)
    .springify()
    .damping(22),

  categories: FadeInDown.delay(180)
    .duration(400)
    .springify()
    .damping(22),

  /** Stagger function for card items */
  cardItem: (index: number) =>
    FadeInDown.delay(280 + index * 70)
      .springify()
      .damping(22)
      .stiffness(120),
};
