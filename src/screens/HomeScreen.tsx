import React, { useCallback, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  useWindowDimensions,
  ListRenderItemInfo,
  TouchableOpacity,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { spacing, borderRadius } from '../theme/spacing';
import { typography } from '../theme/typography';
import { getNumColumns, getCardWidth } from '../utils/responsive';
import { travelPackages } from '../data/packages';
import { TravelPackage, RootStackParamList } from '../types';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import PackageCard from '../components/PackageCard';

type HomeNavProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const GAP = 16;

const HomeScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const navigation = useNavigation<HomeNavProp>();

  const numColumns = useMemo(() => getNumColumns(width), [width]);
  const cardWidth = useMemo(
    () => getCardWidth(width, numColumns, spacing.lg, GAP),
    [width, numColumns]
  );

  const handlePackagePress = useCallback(
    (item: TravelPackage) => {
      navigation.navigate('Details', { package: item });
    },
    [navigation]
  );

  const renderItem = useCallback(
    ({ item, index }: ListRenderItemInfo<TravelPackage>) => (
      <PackageCard
        item={item}
        cardWidth={cardWidth}
        index={index}
        onPress={handlePackagePress}
      />
    ),
    [cardWidth, handlePackagePress]
  );

  const keyExtractor = useCallback((item: TravelPackage) => item.id, []);

  const ListHeader = useMemo(
    () => (
      <View>
        {/* Hero Search Section */}
        <SearchBar />

        {/* Category Tabs */}
        <CategoryFilter />
      </View>
    ),
    []
  );

  const ListFooter = useMemo(
    () => (
      <View style={styles.trustBar}>
        {/* Trust badges row — inspired by Tryp.com */}
        <View style={styles.trustItem}>
          <View style={[styles.trustIcon, { backgroundColor: colors.primarySoft }]}>
            <Ionicons name="headset-outline" size={20} color={colors.primary} />
          </View>
          <View style={styles.trustTextContainer}>
            <Text style={styles.trustTitle}>We are here for you</Text>
            <Text style={styles.trustSubtitle}>Support answers in seconds</Text>
          </View>
        </View>

        <View style={styles.trustDivider} />

        <View style={styles.trustItem}>
          <View style={[styles.trustIcon, { backgroundColor: '#FEF3C7' }]}>
            <Ionicons name="star" size={20} color={colors.gold} />
          </View>
          <View style={styles.trustTextContainer}>
            <Text style={styles.trustTitle}>Traveler Reviews</Text>
            <Text style={styles.trustSubtitle}>4.7 ★★★★★</Text>
          </View>
        </View>

        <View style={styles.trustDivider} />

        <View style={styles.trustItem}>
          <View style={[styles.trustIcon, { backgroundColor: colors.primarySoft }]}>
            <Ionicons name="shield-checkmark-outline" size={20} color={colors.primary} />
          </View>
          <View style={styles.trustTextContainer}>
            <Text style={styles.trustTitle}>Book with confidence</Text>
            <Text style={styles.trustSubtitle}>Best price guarantee</Text>
          </View>
        </View>
      </View>
    ),
    []
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <FlatList
        data={travelPackages}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        numColumns={numColumns}
        key={`grid-${numColumns}`}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={ListFooter}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : undefined}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={6}
        windowSize={5}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxxxl,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    gap: spacing.lg,
  },

  // Trust bar
  trustBar: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginTop: spacing.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  trustItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  trustIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trustTextContainer: {
    flex: 1,
  },
  trustTitle: {
    ...typography.bodySemiBold,
    color: colors.text,
  },
  trustSubtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xxs,
  },
  trustDivider: {
    height: 1,
    backgroundColor: colors.borderLight,
  },
});

export default HomeScreen;
