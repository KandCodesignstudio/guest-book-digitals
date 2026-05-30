import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
  ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { clientConfig } from '../../config/clientConfig';

const { colors } = clientConfig;

// ----------------------------------------------------------------
// Helpers
// ----------------------------------------------------------------
function openLink(url) {
  Linking.openURL(url).catch(() => Alert.alert('Unable to open link'));
}

function callPhone(phone) {
  Linking.openURL(`tel:${phone}`).catch(() =>
    Alert.alert('Unable to open phone dialer')
  );
}

// ----------------------------------------------------------------
// Host profile card
// ----------------------------------------------------------------
function HostCard() {
  const { host } = clientConfig;
  return (
    <View style={styles.hostCard}>
      {/* Avatar */}
      {host.photo ? (
        <ImageBackground
          source={host.photo}
          style={styles.hostAvatar}
          imageStyle={{ borderRadius: 36 }}
        />
      ) : (
        <View style={styles.hostAvatarPlaceholder}>
          <Ionicons name="person" size={30} color={colors.primary} />
        </View>
      )}
      <Text style={styles.hostName}>{host.name}</Text>
      <Text style={styles.hostBio}>{host.bio}</Text>

      {/* Contact buttons */}
      <View style={styles.contactBtns}>
        <TouchableOpacity
          style={[styles.contactBtn, { backgroundColor: colors.primary }]}
          onPress={() => openLink(`sms:${host.phone}`)}
          activeOpacity={0.8}
        >
          <Ionicons name="chatbubble-outline" size={18} color="#FFFFFF" />
          <Text style={styles.contactBtnText}>Message</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.contactBtn, { backgroundColor: '#25D366' }]}
          onPress={() => openLink(`https://wa.me/${host.whatsapp}`)}
          activeOpacity={0.8}
        >
          <Ionicons name="logo-whatsapp" size={18} color="#FFFFFF" />
          <Text style={styles.contactBtnText}>WhatsApp</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ----------------------------------------------------------------
// Emergency contacts section
// ----------------------------------------------------------------
function EmergencySection() {
  return (
    <View style={styles.block}>
      <View style={styles.sectionHeading}>
        <Ionicons name="alert-circle-outline" size={16} color={colors.primary} />
        <Text style={styles.sectionHeadingText}>EMERGENCY CONTACTS</Text>
      </View>
      <View style={styles.card}>
        {clientConfig.emergencyContacts.map((item, i) => (
          <View
            key={i}
            style={[
              styles.emergencyRow,
              i < clientConfig.emergencyContacts.length - 1 && styles.emergencyRowBorder,
            ]}
          >
            <View style={styles.emergencyInfo}>
              <Text style={styles.emergencyLabel}>{item.label}</Text>
              <Text style={styles.emergencyPhone}>{item.phone}</Text>
            </View>
            <TouchableOpacity
              style={styles.callBtn}
              onPress={() => callPhone(item.phone)}
              activeOpacity={0.8}
            >
              <Ionicons name="call" size={15} color="#FFFFFF" />
              <Text style={styles.callBtnText}>Call</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
}

// ----------------------------------------------------------------
// Property address card
// ----------------------------------------------------------------
function AddressCard() {
  return (
    <View style={styles.block}>
      <View style={styles.sectionHeading}>
        <Ionicons name="location-outline" size={16} color={colors.primary} />
        <Text style={styles.sectionHeadingText}>PROPERTY ADDRESS</Text>
      </View>
      <TouchableOpacity
        style={[styles.card, styles.addressCard]}
        onPress={() => openLink(clientConfig.mapUrl)}
        activeOpacity={0.8}
      >
        <Ionicons name="home-outline" size={20} color={colors.primary} />
        <View style={styles.addressInfo}>
          <Text style={styles.addressText}>{clientConfig.address}</Text>
          <Text style={styles.addressLink}>Tap for directions</Text>
        </View>
        <Ionicons name="open-outline" size={18} color={colors.textLight} />
      </TouchableOpacity>
    </View>
  );
}

// ----------------------------------------------------------------
// Review section
// ----------------------------------------------------------------
function ReviewSection() {
  if (!clientConfig.reviewLinks || clientConfig.reviewLinks.length === 0) return null;

  return (
    <View style={styles.block}>
      <View style={styles.sectionHeading}>
        <Ionicons name="heart-outline" size={16} color={colors.primary} />
        <Text style={styles.sectionHeadingText}>ENJOYED YOUR STAY?</Text>
      </View>
      <View style={styles.reviewBanner}>
        <Text style={styles.reviewTitle}>Leave us a review! 🌟</Text>
        <Text style={styles.reviewSubtitle}>
          Your feedback helps future guests and means the world to us.
        </Text>
        <View style={styles.reviewBtns}>
          {clientConfig.reviewLinks.map((link, i) => (
            <TouchableOpacity
              key={i}
              style={[
                styles.reviewBtn,
                !link.url && styles.reviewBtnDisabled,
              ]}
              onPress={() => link.url ? openLink(link.url) : Alert.alert('Link coming soon', 'The host will add this link soon.')}
              activeOpacity={0.8}
            >
              <Ionicons name={link.icon} size={16} color="#FFFFFF" />
              <Text style={styles.reviewBtnText}>{link.platform}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}

// ----------------------------------------------------------------
// Main screen
// ----------------------------------------------------------------
export default function ContactScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Screen header */}
        <View style={styles.screenHeader}>
          <Text style={styles.screenTitle}>Contact & Help</Text>
          <Text style={styles.screenSubtitle}>We're here if you need anything</Text>
        </View>

        <HostCard />
        <EmergencySection />
        <AddressCard />
        <ReviewSection />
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

  // Host card
  hostCard: {
    backgroundColor: colors.cardBg,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  hostAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    marginBottom: 12,
  },
  hostAvatarPlaceholder: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  hostName: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 6,
  },
  hostBio: {
    fontSize: 14,
    color: colors.textLight,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  contactBtns: {
    flexDirection: 'row',
    gap: 10,
  },
  contactBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 11,
    gap: 7,
  },
  contactBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  // Generic block
  block: {
    marginBottom: 20,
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

  // Card
  card: {
    backgroundColor: colors.cardBg,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },

  // Emergency rows
  emergencyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 12,
  },
  emergencyRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  emergencyInfo: {
    flex: 1,
  },
  emergencyLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  emergencyPhone: {
    fontSize: 13,
    color: colors.textLight,
    marginTop: 2,
  },
  callBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 5,
  },
  callBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  // Address card
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  addressInfo: {
    flex: 1,
  },
  addressText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    lineHeight: 20,
  },
  addressLink: {
    fontSize: 12,
    color: colors.primary,
    marginTop: 2,
  },

  // Review banner
  reviewBanner: {
    backgroundColor: colors.accent,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.primary + '25',
  },
  reviewTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 6,
    textAlign: 'center',
  },
  reviewSubtitle: {
    fontSize: 13,
    color: colors.textLight,
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 16,
  },
  reviewBtns: {
    flexDirection: 'row',
    gap: 10,
  },
  reviewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingVertical: 10,
    gap: 6,
  },
  reviewBtnDisabled: {
    opacity: 0.6,
  },
  reviewBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
