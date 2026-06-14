import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { spacing, borderRadius } from '../theme/spacing';
import { typography } from '../theme/typography';
import { homeAnimations } from '../animations/screenAnimations';
 
const HERO_IMAGE = 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600';
 
const SearchBar: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
 
  return (
    <View style={styles.heroWrapper}>
      <ImageBackground
        source={{ uri: HERO_IMAGE }}
        style={[styles.heroImage, { paddingTop: insets.top + spacing.md }]}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.15)', 'rgba(0,0,0,0.05)', 'rgba(0,0,0,0.45)']}
          locations={[0, 0.4, 1]}
          style={StyleSheet.absoluteFillObject}
        />
 
        {/* Top Bar */}
        <Animated.View entering={homeAnimations.searchBar} style={styles.topBar}>
          <View style={styles.logoContainer}>
            <Ionicons name="paper-plane" size={22} color={colors.white} />
            <Text style={styles.logoText}>TRYP</Text>
            <Text style={styles.logoDot}>.com</Text>
          </View>
          <View style={styles.topBarRight}>
            <TouchableOpacity style={styles.topBarButton} activeOpacity={0.7}>
              <Text style={styles.topBarButtonText}>Live Agent</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.avatarButton} activeOpacity={0.7}>
              <Ionicons name="person-outline" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </Animated.View>
 
        {/* Hero Text */}
        <View style={styles.heroTextContainer}>
          <Text style={styles.heroTitle}>Travel more, for less</Text>
          <Text style={styles.heroSubtitle}>
            Flights, stays and experiences combined with AI
          </Text>
        </View>
 
        {/* Search Card */}
        <Animated.View
          entering={homeAnimations.categories}
          style={[styles.searchCard, isMobile && styles.searchCardMobile]}
        >
          {/* Where */}
          <TouchableOpacity
            style={[styles.searchSection, isMobile && { flex: 0 }]}
            activeOpacity={0.7}
          >
            <View style={styles.searchIconCircle}>
              <Ionicons name="location-outline" size={18} color={colors.primary} />
            </View>
            <View style={styles.searchTextContainer}>
              <Text style={styles.searchLabel}>Where to?</Text>
              <Text style={styles.searchValue}>Anywhere</Text>
            </View>
          </TouchableOpacity>
 
          {isMobile ? (
            <View style={styles.searchDividerHorizontal} />
          ) : (
            <View style={styles.searchDivider} />
          )}
 
          {/* When */}
          <TouchableOpacity
            style={[styles.searchSection, isMobile && { flex: 0 }]}
            activeOpacity={0.7}
          >
            <View style={styles.searchIconCircle}>
              <Ionicons name="calendar-outline" size={18} color={colors.primary} />
            </View>
            <View style={styles.searchTextContainer}>
              <Text style={styles.searchLabel}>When?</Text>
              <Text style={styles.searchValue}>Anytime</Text>
            </View>
          </TouchableOpacity>
 
          {isMobile ? (
            <View style={styles.searchDividerHorizontal} />
          ) : (
            <View style={styles.searchDivider} />
          )}
 
          {/* Travelers */}
          <TouchableOpacity
            style={[styles.searchSectionSmall, isMobile && { flex: 0 }]}
            activeOpacity={0.7}
          >
            <View style={styles.searchIconCircle}>
              <Ionicons name="people-outline" size={18} color={colors.primary} />
            </View>
            <View style={styles.searchTextContainer}>
              <Text style={styles.searchLabel}>Travelers</Text>
              <Text style={styles.searchValue}>1 traveller</Text>
            </View>
          </TouchableOpacity>
 
          {/* Search Button */}
          <TouchableOpacity
            style={[styles.searchButton, isMobile && styles.searchButtonMobile]}
            activeOpacity={0.8}
          >
            <Ionicons name="search" size={18} color={colors.white} />
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </Animated.View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  heroWrapper: {
    marginBottom: spacing.sm,
  },
  heroImage: {
    width: '100%',
    minHeight: 320,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  logoText: {
    fontFamily: 'Outfit_700Bold',
    fontSize: 22,
    color: colors.white,
    letterSpacing: 1,
  },
  logoDot: {
    fontFamily: 'Outfit_400Regular',
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  topBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  topBarButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  topBarButtonText: {
    ...typography.bodyMedium,
    color: colors.white,
  },
  avatarButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTextContainer: {
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  heroTitle: {
    fontFamily: 'Outfit_700Bold',
    fontSize: 28,
    color: colors.white,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  heroSubtitle: {
    ...typography.body,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  searchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    marginHorizontal: spacing.lg,
    marginBottom: -24,
    borderRadius: borderRadius.xxl,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
    zIndex: 10,
  },
  searchSection: {
    flex: 1.2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  searchSectionSmall: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  searchIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchTextContainer: {
    flex: 1,
  },
  searchLabel: {
    ...typography.tag,
    color: colors.textTertiary,
  },
  searchValue: {
    ...typography.captionMedium,
    color: colors.text,
  },
  searchDivider: {
    width: 1,
    height: 32,
    backgroundColor: colors.border,
    marginHorizontal: spacing.sm,
  },
  searchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    gap: spacing.xs,
    marginLeft: spacing.sm,
  },
  searchButtonText: {
    ...typography.captionMedium,
    color: colors.white,
  },
  searchCardMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: spacing.md,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.xl,
    marginBottom: -60,
  },
  searchDividerHorizontal: {
    height: 1,
    backgroundColor: colors.borderLight,
    marginVertical: spacing.xxs,
  },
  searchButtonMobile: {
    marginLeft: 0,
    marginTop: spacing.sm,
    justifyContent: 'center',
  },
});

export default React.memo(SearchBar);
