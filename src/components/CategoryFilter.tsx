import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { spacing, borderRadius } from '../theme/spacing';
import { typography } from '../theme/typography';
import { categories } from '../data/packages';

interface CategoryFilterProps {
  onCategoryChange?: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ onCategoryChange }) => {
  const [activeCategory, setActiveCategory] = useState('beach');

  const handlePress = (categoryId: string) => {
    setActiveCategory(categoryId);
    onCategoryChange?.(categoryId);
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
        bounces={false}
      >
        {categories.map((category) => {
          const isActive = activeCategory === category.id;
          const isDropdown = 'isDropdown' in category && category.isDropdown;

          return (
            <TouchableOpacity
              key={category.id}
              onPress={() => handlePress(category.id)}
              activeOpacity={0.7}
              style={[styles.tab]}
            >
              {/* NEW badge for Trips */}
              {isDropdown && (
                <View style={styles.newBadge}>
                  <Text style={styles.newBadgeText}>NEW</Text>
                </View>
              )}

              <View style={styles.tabContent}>
                <Text style={styles.emoji}>{category.emoji}</Text>
                <Text
                  style={[
                    styles.tabText,
                    isActive && styles.tabTextActive,
                  ]}
                >
                  {category.label}
                </Text>
                {isDropdown && (
                  <Ionicons
                    name="chevron-down"
                    size={14}
                    color={isActive ? colors.categoryTextActive : colors.categoryTextInactive}
                  />
                )}
              </View>

              {/* Active underline */}
              {isActive && <View style={styles.activeUnderline} />}
            </TouchableOpacity>
          );
        })}

        {/* Filters button */}
        <TouchableOpacity style={styles.filtersTab} activeOpacity={0.7}>
          <Ionicons name="options-outline" size={16} color={colors.primary} />
          <Text style={styles.filtersText}>Filters</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.bottomBorder} />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.white,
    paddingTop: spacing.xxxl,
  },
  container: {
    paddingHorizontal: spacing.lg,
    alignItems: 'flex-end',
  },
  tab: {
    marginRight: spacing.xl,
    paddingBottom: spacing.md,
    position: 'relative',
    alignItems: 'center',
  },
  tabContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
  },
  emoji: {
    fontSize: 18,
  },
  tabText: {
    ...typography.captionMedium,
    color: colors.categoryTextInactive,
    fontSize: 14,
  },
  tabTextActive: {
    color: colors.categoryTextActive,
  },
  activeUnderline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: colors.categoryUnderline,
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },
  newBadge: {
    position: 'absolute',
    top: -14,
    left: '50%',
    backgroundColor: '#F0E6FF',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: borderRadius.xs,
    zIndex: 1,
    transform: [{ translateX: -16 }],
  },
  newBadgeText: {
    ...typography.tiny,
    color: '#7C3AED',
    fontFamily: 'Outfit_600SemiBold',
    fontSize: 9,
    letterSpacing: 0.5,
  },
  filtersTab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
    paddingBottom: spacing.md,
  },
  filtersText: {
    ...typography.captionMedium,
    color: colors.primary,
    fontSize: 14,
  },
  bottomBorder: {
    height: 1,
    backgroundColor: colors.borderLight,
  },
});

export default React.memo(CategoryFilter);
