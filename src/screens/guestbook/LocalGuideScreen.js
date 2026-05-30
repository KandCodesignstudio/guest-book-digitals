import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { clientConfig } from '../../config/clientConfig';

const { colors } = clientConfig;

// ----------------------------------------------------------------
// Utility — open a map URL or show an alert if none provided
// ----------------------------------------------------------------
function openMap(url) {
  if (!url) {
    Alert.alert('No directions link', 'The host has not added a map link yet.');
    return;
  }
  Linking.openURL(url).catch(() => Alert.alert('Unable to open map'));
}

// ----------------------------------------------------------------
// Section heading component
// ----------------------------------------------------------------
function SectionHeading({ icon, title }) {
  return (
    <View style={styles.sectionHeading}>
      <Ionicons name={icon} size={16} color={colors.primary} />
      <Text style={styles.sectionHeadingText}>{title.toUpperCase()}</Text>
    </View>
  );
}

// ----------------------------------------------------------------
// Host's top picks — highlighted callout cards
// ----------------------------------------------------------------
function TopPicksSection() {
  return (
    <View style={styles.block}>
      <SectionHeading icon="ribbon-outline" title="Host's Top Picks" />
      <View style={styles.topPicksContainer}>
        {clientConfig.hostTopPicks.map((pick, i) => (
          <View key={i} style={styles.topPickCard}>
            <Ionicons name="star" size={14} color={colors.secondary} style={{ marginTop: 2 }} />
            <Text style={styles.topPickText}>{pick}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

// ----------------------------------------------------------------
// Restaurant card
// ----------------------------------------------------------------
function RestaurantCard({ name, cuisine, distance, mapUrl }) {
  return (
    <View style={styles.placeCard}>
      <View style={styles.placeIconBg}>
        <Ionicons name="restaurant-outline" size={20} color={colors.primary} />
      </View>
      <View style={styles.placeInfo}>
        <Text style={styles.placeName}>{name}</Text>
        <Text style={styles.placeMeta}>{cuisine} • {distance}</Text>
      </View>
      <TouchableOpacity style={styles.dirBtn} onPress={() => openMap(mapUrl)} activeOpacity={0.8}>
        <Ionicons name="navigate-outline" size={14} color="#FFFFFF" />
        <Text style={styles.dirBtnText}>Go</Text>
      </TouchableOpacity>
    </View>
  );
}

// ----------------------------------------------------------------
// Things to do card
// ----------------------------------------------------------------
function ActivityCard({ name, description, distance, mapUrl }) {
  return (
    <View style={styles.activityCard}>
      <View style={styles.activityTop}>
        <View style={styles.activityIconBg}>
          <Ionicons name="compass-outline" size={20} color={colors.primary} />
        </View>
        <View style={styles.activityInfo}>
          <Text style={styles.placeName}>{name}</Text>
          {distance ? <Text style={styles.placeMeta}>{distance} away</Text> : null}
        </View>
        <TouchableOpacity style={styles.dirBtn} onPress={() => openMap(mapUrl)} activeOpacity={0.8}>
          <Ionicons name="navigate-outline" size={14} color="#FFFFFF" />
          <Text style={styles.dirBtnText}>Go</Text>
        </TouchableOpacity>
      </View>
      {description ? <Text style={styles.activityDescription}>{description}</Text> : null}
    </View>
  );
}

// ----------------------------------------------------------------
// Grocery card (simpler)
// ----------------------------------------------------------------
function GroceryCard({ name, distance, mapUrl }) {
  return (
    <View style={styles.placeCard}>
      <View style={styles.placeIconBg}>
        <Ionicons name="cart-outline" size={20} color={colors.primary} />
      </View>
      <View style={styles.placeInfo}>
        <Text style={styles.placeName}>{name}</Text>
        <Text style={styles.placeMeta}>{distance} away</Text>
      </View>
      <TouchableOpacity style={styles.dirBtn} onPress={() => openMap(mapUrl)} activeOpacity={0.8}>
        <Ionicons name="navigate-outline" size={14} color="#FFFFFF" />
        <Text style={styles.dirBtnText}>Go</Text>
      </TouchableOpacity>
    </View>
  );
}

// ----------------------------------------------------------------
// Transportation tip row
// ----------------------------------------------------------------
function TransportTip({ text }) {
  return (
    <View style={styles.tipRow}>
      <Ionicons name="checkmark-circle" size={16} color={colors.primary} style={{ marginTop: 1 }} />
      <Text style={styles.tipText}>{text}</Text>
    </View>
  );
}

// ----------------------------------------------------------------
// Main screen
// ----------------------------------------------------------------
export default function LocalGuideScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Screen header */}
        <View style={styles.screenHeader}>
          <Text style={styles.screenTitle}>Local Guide</Text>
          <Text style={styles.screenSubtitle}>Hand-picked tips from your host</Text>
        </View>

        {/* Host's top picks */}
        <TopPicksSection />

        {/* Restaurants */}
        <View style={styles.block}>
          <SectionHeading icon="restaurant-outline" title="Restaurants & Cafes" />
          {clientConfig.restaurants.map((r, i) => (
            <RestaurantCard key={i} {...r} />
          ))}
        </View>

        {/* Things to do */}
        <View style={styles.block}>
          <SectionHeading icon="compass-outline" title="Things To Do" />
          {clientConfig.thingsToDo.map((a, i) => (
            <ActivityCard key={i} {...a} />
          ))}
        </View>

        {/* Grocery & Shopping */}
        <View style={styles.block}>
          <SectionHeading icon="cart-outline" title="Grocery & Shopping" />
          {clientConfig.groceries.map((g, i) => (
            <GroceryCard key={i} {...g} />
          ))}
        </View>

        {/* Transportation */}
        <View style={styles.block}>
          <SectionHeading icon="bus-outline" title="Transportation Tips" />
          <View style={styles.tipsCard}>
            {clientConfig.transportationTips.map((tip, i) => (
              <TransportTip key={i} text={tip} />
            ))}
          </View>
        </View>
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

  // Section block
  block: {
    marginBottom: 24,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  sectionHeadingText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: 2,
  },

  // Top picks
  topPicksContainer: {
    gap: 8,
  },
  topPickCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.accent,
    borderRadius: 10,
    padding: 12,
    gap: 10,
    borderLeftWidth: 3,
    borderLeftColor: colors.secondary,
  },
  topPickText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },

  // Place cards (restaurant / grocery)
  placeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBg,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    gap: 12,
  },
  placeIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeInfo: {
    flex: 1,
  },
  placeName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  placeMeta: {
    fontSize: 12,
    color: colors.textLight,
    marginTop: 2,
  },

  // Activity card
  activityCard: {
    backgroundColor: colors.cardBg,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  activityTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  activityIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityInfo: {
    flex: 1,
  },
  activityDescription: {
    fontSize: 13,
    color: colors.textLight,
    lineHeight: 19,
    marginTop: 8,
    paddingLeft: 52,
  },

  // Directions button
  dirBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
    gap: 4,
  },
  dirBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  // Transportation tips
  tipsCard: {
    backgroundColor: colors.cardBg,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    gap: 10,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
});
