import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { clientConfig } from '../../config/clientConfig';

const { colors } = clientConfig;
const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2; // 2-column grid with padding

// ----------------------------------------------------------------
// Group amenities by their category field
// ----------------------------------------------------------------
function groupByCategory(amenities) {
  return amenities.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});
}

// ----------------------------------------------------------------
// Single amenity card
// ----------------------------------------------------------------
function AmenityCard({ icon, label }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardIconBg}>
        <Ionicons name={icon} size={26} color={colors.primary} />
      </View>
      <Text style={styles.cardLabel}>{label}</Text>
    </View>
  );
}

// ----------------------------------------------------------------
// Main screen
// ----------------------------------------------------------------
export default function AmenitiesScreen() {
  const grouped = groupByCategory(clientConfig.amenities);
  const categories = Object.keys(grouped);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Screen header */}
        <View style={styles.screenHeader}>
          <Text style={styles.screenTitle}>Amenities</Text>
          <Text style={styles.screenSubtitle}>What's included in your stay</Text>
        </View>

        {categories.map((category) => (
          <View key={category} style={styles.categoryBlock}>
            {/* Category heading */}
            <Text style={styles.categoryLabel}>{category.toUpperCase()}</Text>

            {/* 2-column grid */}
            <View style={styles.grid}>
              {grouped[category].map((item, i) => (
                <AmenityCard key={i} icon={item.icon} label={item.label} />
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },

  // Screen header
  screenHeader: {
    paddingTop: 20,
    paddingBottom: 16,
  },
  screenTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 4,
  },
  screenSubtitle: {
    fontSize: 14,
    color: colors.textLight,
  },

  // Category block
  categoryBlock: {
    marginBottom: 24,
  },
  categoryLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: 2,
    marginBottom: 10,
  },

  // 2-column grid
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },

  // Amenity card
  card: {
    width: CARD_WIDTH,
    backgroundColor: colors.cardBg,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardIconBg: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  cardLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    lineHeight: 18,
  },
});
