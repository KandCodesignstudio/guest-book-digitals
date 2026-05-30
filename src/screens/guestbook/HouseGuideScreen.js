import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Linking,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Clipboard } from 'react-native';
import { clientConfig } from '../../config/clientConfig';

const { colors } = clientConfig;

// ----------------------------------------------------------------
// WiFi Card — tappable card that copies password to clipboard
// ----------------------------------------------------------------
function WifiCard() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    Clipboard.setString(clientConfig.wifi.password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <TouchableOpacity style={styles.wifiCard} onPress={handleCopy} activeOpacity={0.8}>
      <View style={styles.wifiIconBg}>
        <Ionicons name="wifi" size={22} color={colors.primary} />
      </View>
      <View style={styles.wifiInfo}>
        <Text style={styles.wifiLabel}>WiFi Network</Text>
        <Text style={styles.wifiNetwork}>{clientConfig.wifi.network}</Text>
        <Text style={styles.wifiPassword}>{clientConfig.wifi.password}</Text>
      </View>
      <View style={styles.wifiCopyBtn}>
        <Ionicons name={copied ? 'checkmark' : 'copy-outline'} size={20} color={copied ? colors.primary : colors.textLight} />
        <Text style={[styles.wifiCopyText, copied && { color: colors.primary }]}>
          {copied ? 'Copied!' : 'Copy'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

// ----------------------------------------------------------------
// Collapsible Section Card
// ----------------------------------------------------------------
function CollapsibleSection({ title, icon, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const rotation = useRef(new Animated.Value(defaultOpen ? 1 : 0)).current;

  const toggle = () => {
    const toValue = open ? 0 : 1;
    Animated.timing(rotation, {
      toValue,
      duration: 250,
      useNativeDriver: true,
    }).start();
    setOpen(!open);
  };

  const chevronRotation = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <View style={styles.section}>
      <TouchableOpacity style={styles.sectionHeader} onPress={toggle} activeOpacity={0.8}>
        <View style={styles.sectionIconBg}>
          <Ionicons name={icon} size={18} color={colors.primary} />
        </View>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Animated.View style={{ transform: [{ rotate: chevronRotation }] }}>
          <Ionicons name="chevron-down" size={18} color={colors.textLight} />
        </Animated.View>
      </TouchableOpacity>
      {open && <View style={styles.sectionBody}>{children}</View>}
    </View>
  );
}

// ----------------------------------------------------------------
// Bullet list item
// ----------------------------------------------------------------
function BulletItem({ text }) {
  return (
    <View style={styles.bulletItem}>
      <View style={styles.bullet} />
      <Text style={styles.bulletText}>{text}</Text>
    </View>
  );
}

// ----------------------------------------------------------------
// Appliance item
// ----------------------------------------------------------------
function ApplianceItem({ name, instructions }) {
  return (
    <View style={styles.applianceItem}>
      <Text style={styles.applianceName}>{name}</Text>
      <Text style={styles.applianceInstructions}>{instructions}</Text>
    </View>
  );
}

// ----------------------------------------------------------------
// Emergency contact row with tap-to-call
// ----------------------------------------------------------------
function EmergencyContact({ label, phone }) {
  const handleCall = () => {
    Linking.openURL(`tel:${phone}`).catch(() =>
      Alert.alert('Unable to open phone dialer')
    );
  };

  return (
    <View style={styles.emergencyRow}>
      <View style={styles.emergencyInfo}>
        <Text style={styles.emergencyLabel}>{label}</Text>
        <Text style={styles.emergencyPhone}>{phone}</Text>
      </View>
      <TouchableOpacity style={styles.callBtn} onPress={handleCall} activeOpacity={0.8}>
        <Ionicons name="call" size={16} color="#FFFFFF" />
        <Text style={styles.callBtnText}>Call</Text>
      </TouchableOpacity>
    </View>
  );
}

// ----------------------------------------------------------------
// Main screen
// ----------------------------------------------------------------
export default function HouseGuideScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Screen header */}
        <View style={styles.screenHeader}>
          <Text style={styles.screenTitle}>House Guide</Text>
          <Text style={styles.screenSubtitle}>Everything you need for a smooth stay</Text>
        </View>

        {/* WiFi card — always visible at top */}
        <WifiCard />

        {/* Check-in Instructions */}
        <CollapsibleSection title="Check-In Instructions" icon="log-in-outline" defaultOpen>
          {clientConfig.checkInInstructions.map((item, i) => (
            <BulletItem key={i} text={item} />
          ))}
        </CollapsibleSection>

        {/* Check-out Instructions */}
        <CollapsibleSection title="Check-Out Instructions" icon="log-out-outline">
          {clientConfig.checkOutInstructions.map((item, i) => (
            <BulletItem key={i} text={item} />
          ))}
        </CollapsibleSection>

        {/* House Rules */}
        <CollapsibleSection title="House Rules" icon="shield-checkmark-outline">
          {clientConfig.houseRules.map((item, i) => (
            <BulletItem key={i} text={item} />
          ))}
        </CollapsibleSection>

        {/* Appliances */}
        <CollapsibleSection title="Appliances & How-To" icon="settings-outline">
          {clientConfig.appliances.map((item, i) => (
            <ApplianceItem key={i} name={item.name} instructions={item.instructions} />
          ))}
        </CollapsibleSection>

        {/* Emergency Contacts */}
        <CollapsibleSection title="Emergency Contacts" icon="alert-circle-outline">
          {clientConfig.emergencyContacts.map((item, i) => (
            <EmergencyContact key={i} label={item.label} phone={item.phone} />
          ))}
        </CollapsibleSection>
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

  // WiFi card
  wifiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.primary + '30',
  },
  wifiIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  wifiInfo: {
    flex: 1,
  },
  wifiLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  wifiNetwork: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  wifiPassword: {
    fontSize: 13,
    color: colors.textLight,
    marginTop: 2,
  },
  wifiCopyBtn: {
    alignItems: 'center',
    gap: 2,
  },
  wifiCopyText: {
    fontSize: 11,
    color: colors.textLight,
    fontWeight: '600',
  },

  // Collapsible section
  section: {
    backgroundColor: colors.cardBg,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  sectionIconBg: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  sectionBody: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 12,
  },

  // Bullet items
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    gap: 10,
  },
  bullet: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginTop: 6,
    flexShrink: 0,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },

  // Appliance items
  applianceItem: {
    marginBottom: 14,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  applianceName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  applianceInstructions: {
    fontSize: 13,
    color: colors.textLight,
    lineHeight: 19,
  },

  // Emergency contacts
  emergencyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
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
});
