import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { clientConfig } from '../../config/clientConfig';

const { colors } = clientConfig;
const { width } = Dimensions.get('window');

const QUICK_LINKS = [
  { label: 'House Guide', icon: 'book-outline', tab: 'HouseGuide' },
  { label: 'Amenities', icon: 'star-outline', tab: 'Amenities' },
  { label: 'Local Guide', icon: 'map-outline', tab: 'LocalGuide' },
  { label: 'Contact', icon: 'chatbubble-outline', tab: 'Contact' },
];

export default function WelcomeScreen({ navigation }) {
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const subtitleOpacity = useRef(new Animated.Value(0)).current;
  const tilesOpacity = useRef(new Animated.Value(0)).current;
  const titleY = useRef(new Animated.Value(20)).current;
  const subtitleY = useRef(new Animated.Value(20)).current;
  const tilesY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(titleOpacity, { toValue: 1, duration: 600, useNativeDriver: true }),
        Animated.timing(titleY, { toValue: 0, duration: 600, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(subtitleOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(subtitleY, { toValue: 0, duration: 500, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(tilesOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(tilesY, { toValue: 0, duration: 500, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  const HeroSection = () => {
    const heroContent = (
      <View style={styles.heroOverlay}>
        <Animated.View style={{ opacity: titleOpacity, transform: [{ translateY: titleY }] }}>
          <Text style={styles.welcomeText}>{clientConfig.welcomeMessage}</Text>
          <Animated.View style={{ opacity: subtitleOpacity, transform: [{ translateY: subtitleY }] }}>
            <Text style={styles.welcomeSubtitle}>{clientConfig.welcomeSubtitle}</Text>
          </Animated.View>
        </Animated.View>
      </View>
    );

    if (clientConfig.heroImage) {
      return (
        <ImageBackground source={clientConfig.heroImage} style={styles.hero} resizeMode="cover">
          <View style={styles.imageDimmer} />
          {heroContent}
        </ImageBackground>
      );
    }

    return (
      <View style={[styles.hero, styles.heroGradient]}>
        {heroContent}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <HeroSection />

        {/* Host Card */}
        <View style={styles.hostCard}>
          <View style={styles.hostAvatarContainer}>
            {clientConfig.host.photo ? (
              <ImageBackground source={clientConfig.host.photo} style={styles.hostAvatar} imageStyle={{ borderRadius: 28 }} />
            ) : (
              <View style={styles.hostAvatarPlaceholder}>
                <Ionicons name="person" size={24} color={colors.primary} />
              </View>
            )}
          </View>
          <View style={styles.hostInfo}>
            <Text style={styles.hostedBy}>Hosted by</Text>
            <Text style={styles.hostName}>{clientConfig.host.name}</Text>
          </View>
          <View style={styles.stayBadge}>
            <Ionicons name="shield-checkmark" size={14} color={colors.primary} />
            <Text style={styles.stayBadgeText}>Confirmed</Text>
          </View>
        </View>

        {/* Check-in / Check-out */}
        <View style={styles.datesRow}>
          <View style={styles.dateCard}>
            <Ionicons name="log-in-outline" size={20} color={colors.primary} />
            <Text style={styles.dateLabel}>CHECK-IN</Text>
            <Text style={styles.dateValue}>{clientConfig.checkIn}</Text>
          </View>
          <View style={styles.dateDivider} />
          <View style={styles.dateCard}>
            <Ionicons name="log-out-outline" size={20} color={colors.secondary} />
            <Text style={styles.dateLabel}>CHECK-OUT</Text>
            <Text style={styles.dateValue}>{clientConfig.checkOut}</Text>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.sectionDivider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>QUICK ACCESS</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Quick-access tiles */}
        <Animated.View style={[styles.tilesGrid, { opacity: tilesOpacity, transform: [{ translateY: tilesY }] }]}>
          {QUICK_LINKS.map((link) => (
            <TouchableOpacity
              key={link.tab}
              style={styles.tile}
              onPress={() => navigation.navigate(link.tab)}
              activeOpacity={0.75}
            >
              <View style={styles.tileIconBg}>
                <Ionicons name={link.icon} size={26} color={colors.primary} />
              </View>
              <Text style={styles.tileLabel}>{link.label}</Text>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Property name footer */}
        <View style={styles.propertyFooter}>
          <Ionicons name="home-outline" size={14} color={colors.textLight} />
          <Text style={styles.propertyFooterText}>{clientConfig.propertyName}</Text>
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
    paddingBottom: 32,
  },
  hero: {
    height: 280,
    justifyContent: 'flex-end',
  },
  heroGradient: {
    backgroundColor: colors.primaryDark,
  },
  imageDimmer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  heroOverlay: {
    padding: 24,
    paddingBottom: 28,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
    lineHeight: 34,
  },
  welcomeSubtitle: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 22,
  },
  hostCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBg,
    marginHorizontal: 16,
    marginTop: -20,
    borderRadius: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  hostAvatarContainer: {
    marginRight: 12,
  },
  hostAvatar: {
    width: 56,
    height: 56,
  },
  hostAvatarPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hostInfo: {
    flex: 1,
  },
  hostedBy: {
    fontSize: 11,
    color: colors.textLight,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  hostName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginTop: 2,
  },
  stayBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 4,
  },
  stayBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },
  datesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBg,
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  dateCard: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  dateLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textLight,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginTop: 4,
  },
  dateValue: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
  },
  dateDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border,
    marginHorizontal: 16,
  },
  sectionDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 4,
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textLight,
    letterSpacing: 2,
  },
  tilesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    paddingTop: 12,
    gap: 12,
  },
  tile: {
    width: (width - 48) / 2,
    backgroundColor: colors.cardBg,
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  tileIconBg: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  tileLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
  propertyFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    gap: 6,
  },
  propertyFooterText: {
    fontSize: 12,
    color: colors.textLight,
  },
});
