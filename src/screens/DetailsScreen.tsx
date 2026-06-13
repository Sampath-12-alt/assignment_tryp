import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as Haptics from 'expo-haptics';
import { colors } from '../theme/colors';
import { spacing, borderRadius } from '../theme/spacing';
import { typography } from '../theme/typography';
import { cardToHeroTransition } from '../animations/sharedTransition';
import { detailsAnimations } from '../animations/screenAnimations';
import { RootStackParamList } from '../types';
import BookButton from '../components/BookButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

const HERO_HEIGHT = 340;
const TABS = ['OVERVIEW', 'TRANSPORT', 'ACCOMMODATION', 'FAQS'] as const;

/**
 * Details Screen
 * 
 * Layout mirrors the card's information hierarchy:
 * - Image → expands to hero (shared element)
 * - Title (was "7 days – Bali Escape") → same text, same visual weight, just bigger
 * - Route timeline (was on right of card) → now vertical on the left, full detail
 * - Price (was bottom-left of card) → same position, bottom-left of screen
 * 
 * This mirroring is intentional: the user's eyes don't have to re-scan.
 * They already know where to look for each piece of information.
 */
const DetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { package: pkg } = route.params;
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<typeof TABS[number]>('OVERVIEW');

  const handleBack = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.goBack();
  };

  const handleBook = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* ─── Header Bar (fixed at top) ─── */}
      {/* Appears immediately (50ms) so user always has a way back */}
      <Animated.View
        entering={detailsAnimations.backButton}
        style={[styles.headerBar, { paddingTop: insets.top + spacing.sm }]}
      >
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={handleBack}
            activeOpacity={0.7}
            style={styles.backButton}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <Ionicons name="chevron-back" size={22} color={colors.text} />
          </TouchableOpacity>
          {/* Same title format as card → visual continuity */}
          <Text style={styles.headerTitle} numberOfLines={1}>
            {pkg.duration} – {pkg.title}
          </Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerActionBtn} activeOpacity={0.7}>
            <Ionicons name="heart-outline" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerActionBtn} activeOpacity={0.7}>
            <Ionicons name="share-social-outline" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerActionBtn} activeOpacity={0.7}>
            <Ionicons name="people-outline" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{
          paddingTop: insets.top + 70,
          paddingBottom: insets.bottom + 110,
        }}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        {/* ─── Hero Image (shared element anchor) ─── */}
        {/* This is the keystone: it morphs from the card image to create
            the illusion that the card expanded into this screen. */}
        <View style={styles.heroContainer}>
          <Animated.Image
            source={{ uri: pkg.image }}
            style={[styles.heroImage, { width }]}
            sharedTransitionTag={`package-image-${pkg.id}`}
            sharedTransitionStyle={cardToHeroTransition}
            resizeMode="cover"
          />
          {/* Subtle gradient for the location badge readability */}
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.4)']}
            style={styles.heroGradientBottom}
          />
          <View style={styles.locationBadge}>
            <Text style={styles.locationBadgeText}>{pkg.location.split(' & ')[0]}</Text>
          </View>
        </View>

        {/* ─── Tab Bar ─── */}
        <View style={styles.tabsContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsContent}
            bounces={false}
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <TouchableOpacity
                  key={tab}
                  onPress={() => setActiveTab(tab)}
                  style={styles.tab}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.tabText,
                      isActive && styles.tabTextActive,
                    ]}
                  >
                    {tab}
                  </Text>
                  {isActive && <View style={styles.tabUnderline} />}
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* ─── Content Body ─── */}
        <View style={styles.body}>
          {/* Solid background layer to prevent content bleed-through */}

          {/* Your trip — Route timeline (expanded from card's right-side timeline) */}
          <View>
            <Text style={styles.sectionTitle}>Your trip</Text>
            <View style={styles.routeContainer}>
              {pkg.route.map((stop, i) => (
                <View key={i} style={styles.routeRow}>
                  {/* Left: dot + line */}
                  <View style={styles.routeLeftDot}>
                    <View
                      style={[
                        styles.routeDot,
                        stop.isMain ? styles.routeDotMain : styles.routeDotTransit,
                      ]}
                    />
                    {i < pkg.route.length - 1 && <View style={styles.routeLineVertical} />}
                  </View>
                  {/* Right: city info */}
                  <View style={styles.routeInfo}>
                    <Text
                      style={[
                        styles.routeCityName,
                        !stop.isMain && styles.routeCityTransit,
                      ]}
                    >
                      {stop.city}
                    </Text>
                    {stop.isMain && i === 0 && (
                      <Text style={styles.routeDetail}>Departure • {pkg.dateRange.split(' - ')[0]}</Text>
                    )}
                    {stop.isMain && i === pkg.route.length - 1 && (
                      <Text style={styles.routeDetail}>Return • {pkg.dateRange.split(' - ')[1]}</Text>
                    )}
                    {!stop.isMain && (
                      <Text style={styles.routeDetail}>Connection</Text>
                    )}
                    {stop.isMain && i > 0 && i < pkg.route.length - 1 && (
                      <Text style={styles.routeDetail}>Stay</Text>
                    )}
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Quick info cards — dates, duration, rating */}
          <View style={styles.infoCards}>
            <View style={styles.infoCard}>
              <Ionicons name="calendar-outline" size={18} color={colors.primary} />
              <View style={styles.infoCardTextWrap}>
                <Text style={styles.infoCardLabel}>Dates</Text>
                <Text style={styles.infoCardValue}>{pkg.dateRange}</Text>
              </View>
            </View>
            <View style={styles.infoCard}>
              <Ionicons name="time-outline" size={18} color={colors.primary} />
              <View style={styles.infoCardTextWrap}>
                <Text style={styles.infoCardLabel}>Duration</Text>
                <Text style={styles.infoCardValue}>{pkg.duration}</Text>
              </View>
            </View>
            <View style={styles.infoCard}>
              <Ionicons name="star" size={18} color={colors.gold} />
              <View style={styles.infoCardTextWrap}>
                <Text style={styles.infoCardLabel}>Rating</Text>
                <Text style={styles.infoCardValue}>
                  {pkg.rating} ({pkg.reviewCount.toLocaleString()})
                </Text>
              </View>
            </View>
          </View>

          {/* About section */}
          <View>
            <Text style={styles.sectionTitle}>About this trip</Text>
            <Text style={styles.descriptionText}>{pkg.description}</Text>
            {/* Highlight chips */}
            <View style={styles.highlightsRow}>
              {pkg.highlights.map((h, i) => (
                <View key={i} style={styles.highlightChip}>
                  <Text style={styles.highlightText}>{h}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* What's included */}
          <View>
            <Text style={styles.sectionTitle}>What's included</Text>
            <View style={styles.inclusionsGrid}>
              {pkg.inclusions.map((item, i) => (
                <View key={i} style={styles.inclusionItem}>
                  <View style={styles.checkCircle}>
                    <Ionicons name="checkmark" size={12} color={colors.white} />
                  </View>
                  <Text style={styles.inclusionText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* ─── Sticky Bottom Bar ─── */}
      {/* Price is in the same bottom-left position as the card's price.
          This positional continuity means the user doesn't have to hunt for it. */}
      <Animated.View
        entering={detailsAnimations.bookButton}
        style={[styles.bottomBar, { paddingBottom: insets.bottom + spacing.md }]}
      >
        <View style={styles.bottomBarInner}>
          <Animated.View entering={detailsAnimations.price} style={styles.priceSection}>
            <Text style={styles.priceAmount}>
              {pkg.currency} {pkg.price.toLocaleString('en-IN')}
            </Text>
            <Text style={styles.priceLabel}>Total price for 1 traveller</Text>
          </Animated.View>
          <BookButton
            title="View deal"
            onPress={handleBook}
            style={styles.bookBtn}
          />
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },

  // ─── Header Bar (absolute positioned to stay on top) ───
  headerBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    zIndex: 100,
    elevation: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: spacing.md,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  headerTitle: {
    ...typography.bodyMedium,
    color: colors.text,
    flex: 1,
  },
  headerActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  headerActionBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },

  // ─── Hero ───
  heroContainer: {
    height: HERO_HEIGHT,
    position: 'relative',
    backgroundColor: colors.borderLight,
  },
  heroImage: {
    height: HERO_HEIGHT,
  },
  heroGradientBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
  },
  locationBadge: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.lg,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  locationBadgeText: {
    ...typography.captionMedium,
    color: colors.white,
    fontSize: 12,
  },

  // ─── Tabs ───
  tabsContainer: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  tabsContent: {
    paddingHorizontal: spacing.xl,
  },
  tab: {
    paddingVertical: spacing.lg,
    marginRight: spacing.xxxl,
    position: 'relative',
  },
  tabText: {
    ...typography.tab,
    color: colors.textTertiary,
    textTransform: 'uppercase',
  },
  tabTextActive: {
    color: colors.primary,
  },
  tabUnderline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: colors.primary,
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },

  // ─── Body ───
  body: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    backgroundColor: colors.background,
  },
  sectionTitle: {
    ...typography.heading,
    color: colors.text,
    marginBottom: spacing.xl,
    marginTop: spacing.xxxl,
  },

  // ─── Route Timeline ───
  routeContainer: {
    paddingLeft: spacing.sm,
    marginBottom: spacing.xxl,
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.xl,
    paddingRight: spacing.xl,
    paddingLeft: spacing.xl,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  routeLeftDot: {
    alignItems: 'center',
    width: 24,
    marginRight: spacing.xl,
  },
  routeDot: {
    zIndex: 1,
  },
  routeDotMain: {
    width: 14,
    height: 14,
    backgroundColor: colors.text,
    borderRadius: 7,
  },
  routeDotTransit: {
    width: 12,
    height: 12,
    backgroundColor: colors.white,
    borderWidth: 2.5,
    borderColor: colors.timeline,
    borderRadius: 6,
  },
  routeLineVertical: {
    width: 2.5,
    height: 36,
    backgroundColor: colors.timeline,
    marginTop: -1,
  },
  routeInfo: {
    paddingBottom: spacing.xl,
    flex: 1,
  },
  routeCityName: {
    ...typography.bodyMedium,
    color: colors.text,
    fontSize: 17,
  },
  routeCityTransit: {
    color: colors.textTertiary,
    fontFamily: 'Outfit_400Regular',
  },
  routeDetail: {
    ...typography.caption,
    color: colors.textTertiary,
    marginTop: spacing.xs,
    fontSize: 13,
  },

  // ─── Info Cards ───
  infoCards: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },
  infoCard: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: spacing.sm,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  infoCardTextWrap: {
    flex: 1,
  },
  infoCardLabel: {
    ...typography.caption,
    color: colors.textTertiary,
    marginBottom: spacing.xxs,
  },
  infoCardValue: {
    ...typography.bodySemiBold,
    color: colors.text,
    fontSize: 14,
  },

  // ─── Description ───
  descriptionText: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 26,
    marginBottom: spacing.xxl,
    fontSize: 15,
  },
  highlightsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },
  highlightChip: {
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primarySoftBorder,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
  },
  highlightText: {
    ...typography.bodySemiBold,
    color: colors.primary,
    fontSize: 14,
  },

  // ─── Inclusions ───
  inclusionsGrid: {
    gap: spacing.md,
    marginBottom: spacing.xxxxl,
  },
  inclusionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    backgroundColor: colors.white,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    // Ensure items render above any bleed-through content
    overflow: 'hidden',
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inclusionText: {
    ...typography.bodyMedium,
    color: colors.text,
    fontSize: 15,
  },

  // ─── Bottom Bar ───
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 8,
  },
  bottomBarInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceSection: {
    flex: 1,
  },
  priceAmount: {
    ...typography.priceHero,
    color: colors.text,
  },
  priceLabel: {
    ...typography.tiny,
    color: colors.primary,
    marginTop: spacing.xxs,
  },
  bookBtn: {
    minWidth: 140,
  },
});

export default DetailsScreen;
