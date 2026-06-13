import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  Platform,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  Easing,
  interpolate,
  interpolateColor,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { cardToHeroTransition } from '../animations/sharedTransition';
import { TravelPackage } from '../types';

interface PackageCardProps {
  item: TravelPackage;
  cardWidth: number;
  index: number;
  onPress: (item: TravelPackage) => void;
}

const HOVER_TIMING = {
  duration: 300,
  easing: Easing.bezier(0.25, 0.1, 0.25, 1),
};

const R = 18; // 18px radius — premium, self-contained

const PackageCard: React.FC<PackageCardProps> = ({
  item,
  cardWidth,
  index,
  onPress,
}) => {
  const [isFav, setIsFav] = useState(item.isFavorite);
  const hoverProgress = useSharedValue(0);
  const pressProgress = useSharedValue(0);
  const isHovered = useSharedValue(false);

  // Card outer: lift + scale + border color shift on hover
  const cardAnimatedStyle = useAnimatedStyle(() => {
    const hv = hoverProgress.value;
    const pr = pressProgress.value;
    return {
      transform: [
        { scale: interpolate(hv - pr * 0.4, [-0.4, 0, 1], [0.985, 1, 1.03]) },
        { translateY: interpolate(hv, [0, 1], [0, -4]) },
      ],
      borderColor: interpolateColor(hv, [0, 1], ['#E2E4E9', colors.primary]),
      shadowOpacity: interpolate(hv, [0, 1], [0.05, 0.16]),
      shadowRadius: interpolate(hv, [0, 1], [12, 28]),
      shadowOffset: {
        width: 0,
        height: interpolate(hv, [0, 1], [3, 12]),
      },
      elevation: interpolate(hv, [0, 1], [2, 12]),
    };
  });

  const handleFavorite = useCallback(() => {
    setIsFav((prev) => !prev);
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  }, []);

  const handleHoverIn = useCallback(() => {
    isHovered.value = true;
    hoverProgress.value = withTiming(1, HOVER_TIMING);
  }, [hoverProgress, isHovered]);

  const handleHoverOut = useCallback(() => {
    isHovered.value = false;
    hoverProgress.value = withTiming(0, HOVER_TIMING);
  }, [hoverProgress, isHovered]);

  const handlePressIn = useCallback(() => {
    pressProgress.value = withSpring(1, { damping: 16, stiffness: 200 });
  }, [pressProgress]);

  const handlePressOut = useCallback(() => {
    pressProgress.value = withSpring(0, { damping: 16, stiffness: 200 });
    if (isHovered.value) {
      hoverProgress.value = withTiming(1, HOVER_TIMING);
    }
  }, [pressProgress, hoverProgress, isHovered]);

  const handlePress = useCallback(() => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    onPress(item);
  }, [item, onPress]);

  const imgH = cardWidth * 0.58;
  const routeLen = item.route.length;

  return (
    <Animated.View
      style={[styles.card, cardAnimatedStyle, { width: cardWidth }]}
    >
      <Pressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onHoverIn={handleHoverIn}
        onHoverOut={handleHoverOut}
        style={styles.pressable}
      >
        {/* ── Image ── */}
        <View style={[styles.imageWrap, { height: imgH }]}>
          <Animated.Image
            source={{ uri: item.image }}
            style={[styles.image, { height: imgH }]}
            sharedTransitionTag={`package-image-${item.id}`}
            sharedTransitionStyle={cardToHeroTransition}
            resizeMode="cover"
          />

          {/* Action buttons */}
          <View style={styles.actions}>
            <TouchableOpacity style={styles.actionBtn} activeOpacity={0.7}>
              <Ionicons name="thumbs-up-outline" size={14} color="#FFF" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn} activeOpacity={0.7}>
              <Ionicons name="thumbs-down-outline" size={14} color="#FFF" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, isFav && styles.actionBtnActive]}
              activeOpacity={0.7}
              onPress={handleFavorite}
            >
              <Ionicons
                name={isFav ? 'heart' : 'heart-outline'}
                size={14}
                color={isFav ? '#FF4757' : '#FFF'}
              />
            </TouchableOpacity>
          </View>

          {/* Rating */}
          <View style={styles.rating}>
            <Ionicons name="star" size={10} color="#FFD700" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>

        {/* ── Content body ── */}
        <View style={styles.body}>
          {/* Title + Date row */}
          <View style={styles.titleBlock}>
            <Text style={styles.title} numberOfLines={2}>
              {item.duration} – {item.title}
            </Text>
            <View style={styles.dateRow}>
              <Ionicons name="calendar-outline" size={11} color="#9CA3AF" />
              <Text style={styles.dateText}>{item.dateRange}</Text>
            </View>
            {item.badge && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.badge}</Text>
              </View>
            )}
          </View>

          {/* Route timeline — color-coded dots */}
          <View style={styles.routeSection}>
            {item.route.map((stop, i) => {
              const isOrigin = i === 0;
              const isDestination = i === routeLen - 1;
              // Origin = orange, Destination = blue, Transit = gray ring
              const dotStyle = isOrigin
                ? styles.dotOrigin
                : isDestination
                ? styles.dotDestination
                : stop.isMain
                ? styles.dotStay
                : styles.dotTransit;

              return (
                <View key={i} style={styles.routeStop}>
                  <Text
                    style={[styles.routeCity, !stop.isMain && styles.routeCityLight]}
                    numberOfLines={1}
                  >
                    {stop.city}
                  </Text>
                  <View style={styles.dotCol}>
                    <View style={[styles.dot, dotStyle]} />
                    {i < routeLen - 1 && <View style={styles.dotLine} />}
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* ── Divider ── */}
        <View style={styles.divider} />

        {/* ── Footer: Price + CTA ── */}
        <View style={styles.footer}>
          <View style={styles.priceBlock}>
            <Text style={styles.price}>
              {item.currency} {item.price.toLocaleString('en-IN')}
            </Text>
            <Text style={styles.priceSub}>Total for 1 traveller</Text>
          </View>
          <TouchableOpacity
            style={styles.cta}
            activeOpacity={0.85}
            onPress={handlePress}
          >
            <Text style={styles.ctaText}>View deal</Text>
            <Ionicons name="arrow-forward" size={13} color="#FFF" style={{ marginLeft: 4 }} />
          </TouchableOpacity>
        </View>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  /* ── Card — distinct bordered component ── */
  card: {
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: R,
    borderWidth: 1.5,
    borderColor: '#E2E4E9',
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  pressable: {
    borderRadius: R,
  },

  /* ── Image ── */
  imageWrap: {
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
  },

  /* ── Action buttons ── */
  actions: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    gap: 5,
  },
  actionBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  actionBtnActive: {
    backgroundColor: 'rgba(255,71,87,0.3)',
  },

  /* ── Rating badge ── */
  rating: {
    position: 'absolute',
    bottom: 10,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 7,
  },
  ratingText: {
    fontFamily: 'Outfit_600SemiBold',
    fontSize: 11.5,
    color: '#FFF',
  },

  /* ── Body ── */
  body: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 12,
  },

  /* Title block (left) */
  titleBlock: {
    flex: 1,
    paddingRight: 10,
  },
  title: {
    fontFamily: 'Outfit_600SemiBold',
    fontSize: 16,
    lineHeight: 21,
    color: '#1A1A1A',
    letterSpacing: -0.1,
    marginBottom: 5,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dateText: {
    fontFamily: 'Outfit_400Regular',
    fontSize: 12.5,
    color: '#9CA3AF',
  },
  badge: {
    alignSelf: 'flex-start',
    marginTop: 7,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: 'rgba(232,97,45,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(232,97,45,0.18)',
  },
  badgeText: {
    fontFamily: 'Outfit_500Medium',
    fontSize: 11.5,
    color: colors.primary,
    letterSpacing: 0.2,
  },

  /* Route section (right) — color-coded dots */
  routeSection: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    minWidth: 90,
  },
  routeStop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  routeCity: {
    fontFamily: 'Outfit_500Medium',
    fontSize: 12,
    color: '#374151',
    textAlign: 'right',
  },
  routeCityLight: {
    color: '#C0C4CC',
    fontFamily: 'Outfit_400Regular',
  },
  dotCol: {
    alignItems: 'center',
    width: 12,
  },
  dot: {
    borderRadius: 5,
    zIndex: 1,
  },
  /* Origin dot — brand orange */
  dotOrigin: {
    width: 9,
    height: 9,
    backgroundColor: colors.primary,
  },
  /* Destination dot — blue */
  dotDestination: {
    width: 9,
    height: 9,
    backgroundColor: '#3B82F6',
  },
  /* Stay dot — dark (main stop in the middle) */
  dotStay: {
    width: 8,
    height: 8,
    backgroundColor: '#374151',
  },
  /* Transit dot — hollow ring */
  dotTransit: {
    width: 7,
    height: 7,
    backgroundColor: '#FFF',
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
  },
  dotLine: {
    width: 1.2,
    height: 12,
    backgroundColor: '#E5E7EB',
    marginTop: -0.5,
    marginBottom: -0.5,
  },

  /* ── Divider — clear separation before CTA ── */
  divider: {
    height: 1,
    backgroundColor: '#F0F1F3',
    marginHorizontal: 16,
  },

  /* ── Footer ── */
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  priceBlock: {},
  price: {
    fontFamily: 'Outfit_700Bold',
    fontSize: 18,
    lineHeight: 23,
    color: '#1A1A1A',
    letterSpacing: -0.2,
  },
  priceSub: {
    fontFamily: 'Outfit_400Regular',
    fontSize: 10.5,
    color: '#9CA3AF',
    marginTop: 1,
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 10,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  ctaText: {
    fontFamily: 'Outfit_600SemiBold',
    fontSize: 13.5,
    color: '#FFF',
    letterSpacing: 0.15,
  },
});

export default React.memo(PackageCard);
