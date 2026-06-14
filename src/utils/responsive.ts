import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base design dimensions (iPhone 14 Pro)
const BASE_WIDTH = 393;
const BASE_HEIGHT = 852;

/**
 * Scale a value based on screen width relative to design base.
 */
export const wp = (size: number): number => {
  const scale = SCREEN_WIDTH / BASE_WIDTH;
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

/**
 * Scale a value based on screen height relative to design base.
 */
export const hp = (size: number): number => {
  const scale = SCREEN_HEIGHT / BASE_HEIGHT;
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

/**
 * Get number of grid columns based on current screen width.
 */
export const getNumColumns = (width: number): number => {
  if (width > 1024) return 4;
  if (width > 768) return 3;
  if (width > 480) return 2;
  return 1;
};

/**
 * Get card width based on screen width, columns, and gap.
 */
export const getCardWidth = (
  screenWidth: number,
  numColumns: number,
  horizontalPadding: number = 16,
  gap: number = 12
): number => {
  const totalPadding = horizontalPadding * 2;
  const totalGaps = gap * (numColumns - 1);
  return (screenWidth - totalPadding - totalGaps) / numColumns;
};

/**
 * Check if device is a tablet.
 */
export const isTablet = (width: number): boolean => width > 768;

export { SCREEN_WIDTH, SCREEN_HEIGHT };
