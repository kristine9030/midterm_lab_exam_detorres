import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

import { ScreenHeader } from '@/components/screen-header';
import { useAppTheme, type AppColors } from '@/contexts/theme-context';

function SettingRow({
  icon,
  label,
  subtitle,
  right,
  onPress,
  colors,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  subtitle?: string;
  right?: React.ReactNode;
  onPress?: () => void;
  colors: AppColors;
}) {
  const Wrapper = onPress ? TouchableOpacity : View;
  return (
    <Wrapper style={styles.row} onPress={onPress} activeOpacity={0.7}>
      <Ionicons name={icon} size={20} color="#1878C9" style={styles.rowIcon} />
      <View style={styles.rowTextBlock}>
        <Text style={[styles.rowLabel, { color: colors.text }]}>{label}</Text>
        {subtitle ? <Text style={styles.rowSubtitle}>{subtitle}</Text> : null}
      </View>
      {right}
    </Wrapper>
  );
}

export default function SettingsScreen() {
  const router = useRouter();
  const { isDarkMode, toggleDarkMode, colors } = useAppTheme();
  const [biometric, setBiometric] = useState(true);
  const [criticalAlerts, setCriticalAlerts] = useState(true);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="System Preferences" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.title, { color: colors.text }]}>Settings</Text>

        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>DISPLAY</Text>
        <View style={[styles.card, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
          <SettingRow
            icon="moon-outline"
            label="Dark Mode"
            right={<Switch value={isDarkMode} onValueChange={toggleDarkMode} />}
            colors={colors}
          />
        </View>

        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>SECURITY & PRIVACY</Text>
        <View style={[styles.card, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
          <SettingRow
            icon="finger-print-outline"
            label="Biometric Authentication"
            right={<Switch value={biometric} onValueChange={setBiometric} />}
            colors={colors}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <SettingRow
            icon="lock-closed-outline"
            label="Change Passcode"
            right={<Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />}
            colors={colors}
          />
        </View>

        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>NOTIFICATIONS</Text>
        <View style={[styles.card, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
          <SettingRow
            icon="alert-circle-outline"
            label="Critical Anomaly Alerts"
            subtitle={`Status: ${criticalAlerts ? 'Live Auditory Dumps: ON' : 'Muted'}`}
            right={<Switch value={criticalAlerts} onValueChange={setCriticalAlerts} />}
            colors={colors}
          />
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={() => router.push('/logout')}>
          <Ionicons name="log-out-outline" size={18} color="#D32F2F" />
          <Text style={styles.logoutText}>Log Out Account</Text>
        </TouchableOpacity>

        <Text style={[styles.version, { color: colors.textSecondary }]}>v2.4.1 (Clinical Node Build)</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 40 },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginTop: 4,
  },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  rowIcon: {
    width: 22,
  },
  rowTextBlock: { flex: 1 },
  rowLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  rowSubtitle: {
    fontSize: 11,
    color: '#D32F2F',
    marginTop: 2,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    marginTop: 12,
  },
  logoutText: {
    color: '#D32F2F',
    fontWeight: '700',
    fontSize: 14,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 16,
  },
});
