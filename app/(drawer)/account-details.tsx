import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { ScreenHeader } from '@/components/screen-header';
import { useAuth } from '@/contexts/auth-context';
import { useAppTheme, type AppColors } from '@/contexts/theme-context';

function DetailRow({
  icon,
  label,
  value,
  locked,
  colors,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  locked?: boolean;
  colors: AppColors;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.rowIcon}>
        <Ionicons name={icon} size={20} color="#1878C9" />
      </View>
      <View style={styles.rowTextBlock}>
        <Text style={[styles.rowLabel, { color: colors.textSecondary }]}>{label}</Text>
        <Text style={[styles.rowValue, { color: colors.text }]}>{value}</Text>
      </View>
      <Ionicons name={locked ? 'lock-closed' : 'chevron-forward'} size={16} color={colors.textSecondary} />
    </View>
  );
}

export default function AccountDetailsScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const { colors } = useAppTheme();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Account Details" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.title, { color: colors.text }]}>Personal Information</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Manage your personal details, academic identification nodes, and institutional credentials.
        </Text>

        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>PROFILE DETAILS</Text>
        <View style={[styles.card, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
          <DetailRow icon="person-circle-outline" label="Full Name" value={user.fullName} colors={colors} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <DetailRow icon="calendar-outline" label="Date of Birth" value={user.dateOfBirth} colors={colors} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <DetailRow icon="location-outline" label="Location / Region" value={user.location} colors={colors} />
        </View>

        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>INSTITUTIONAL CREDENTIALS</Text>
        <View style={[styles.card, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
          <DetailRow
            icon="phone-portrait-outline"
            label="SR-Code Identification"
            value={user.srCode}
            locked
            colors={colors}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <DetailRow
            icon="mail-outline"
            label="Institutional Email"
            value={user.institutionalEmail}
            locked
            colors={colors}
          />
        </View>

        <TouchableOpacity
          style={[styles.returnButton, { backgroundColor: colors.surfaceAlt }]}
          onPress={() => router.replace('/profile')}>
          <Ionicons name="arrow-back" size={16} color={colors.headerText} />
          <Text style={[styles.returnButtonText, { color: colors.headerText }]}>Return to Profile</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { padding: 20, paddingBottom: 40 },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#12305C',
  },
  subtitle: {
    fontSize: 13,
    color: '#5A6B7A',
    marginTop: 6,
    lineHeight: 19,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8A96A3',
    letterSpacing: 0.5,
    marginTop: 24,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#F7F9FA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1E5EA',
    paddingHorizontal: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  rowIcon: {
    width: 28,
    alignItems: 'center',
  },
  rowTextBlock: { flex: 1 },
  rowLabel: {
    fontSize: 12,
    color: '#8A96A3',
  },
  rowValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#12305C',
    marginTop: 2,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E1E5EA',
  },
  returnButton: {
    marginTop: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#E3E7EB',
    paddingVertical: 14,
    borderRadius: 10,
  },
  returnButtonText: {
    color: '#33414D',
    fontWeight: '600',
    fontSize: 14,
  },
});
