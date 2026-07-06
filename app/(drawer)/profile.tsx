import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { ScreenHeader } from '@/components/screen-header';
import { useAuth } from '@/contexts/auth-context';
import { useAppTheme } from '@/contexts/theme-context';

export default function ProfileScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const { colors } = useAppTheme();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="User Profile" rightIcon="person-circle-outline" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.banner}>
          <Ionicons name="pulse" size={28} color="rgba(255,255,255,0.5)" style={styles.pulseIcon} />
          <View style={styles.avatarWrap}>
            <View style={[styles.avatarCircle, { borderColor: colors.background }]}>
              <Ionicons name="person" size={56} color="#1878C9" />
            </View>
            <View style={[styles.cameraBadge, { backgroundColor: colors.surface }]}>
              <Ionicons name="camera" size={14} color="#1878C9" />
            </View>
          </View>
        </View>

        <View style={styles.identityBlock}>
          <Text style={[styles.name, { color: colors.text }]}>{user.fullName}</Text>
          <Text style={[styles.tagline, { color: colors.textSecondary }]}>
            BSIT • HealthNode Portal • Developer
          </Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.actionButton, styles.primaryButton]}
              onPress={() => router.push('/account-details')}>
              <Ionicons name="information-circle-outline" size={16} color="#fff" />
              <Text style={styles.primaryButtonText}>Account Details</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.surfaceAlt }]}>
              <Ionicons name="create-outline" size={16} color={colors.text} />
              <Text style={[styles.secondaryButtonText, { color: colors.text }]}>Edit Profile</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={[styles.introCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.introTitle, { color: colors.text }]}>Intro</Text>

          <View style={styles.introRow}>
            <Ionicons name="school-outline" size={18} color={colors.textSecondary} />
            <Text style={[styles.introText, { color: colors.headerText }]}>
              Studies at Batangas State University
            </Text>
          </View>
          <View style={styles.introRow}>
            <Ionicons name="id-card-outline" size={18} color={colors.textSecondary} />
            <Text style={[styles.introText, { color: colors.headerText }]}>SR-Code: {user.srCode}</Text>
          </View>
          <View style={styles.introRow}>
            <Ionicons name="mail-outline" size={18} color={colors.textSecondary} />
            <Text style={[styles.introText, { color: colors.headerText }]}>
              Email: {user.institutionalEmail.replace('g.', '')}
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const BLUE = '#1878C9';

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F6F8' },
  scrollContent: { paddingBottom: 32 },
  banner: {
    height: 140,
    backgroundColor: BLUE,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  pulseIcon: {
    position: 'absolute',
    right: 24,
    top: 24,
  },
  avatarWrap: {
    position: 'absolute',
    bottom: -44,
  },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E3F1FB',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#fff',
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  identityBlock: {
    marginTop: 52,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#12305C',
  },
  tagline: {
    fontSize: 13,
    color: '#5A6B7A',
    marginTop: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
    width: '100%',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 8,
  },
  primaryButton: {
    backgroundColor: BLUE,
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
  secondaryButton: {
    backgroundColor: '#E3E7EB',
  },
  secondaryButtonText: {
    color: '#12305C',
    fontWeight: '600',
    fontSize: 13,
  },
  introCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 20,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E1E5EA',
    gap: 14,
  },
  introTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#12305C',
    marginBottom: 2,
  },
  introRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  introText: {
    fontSize: 14,
    color: '#33414D',
  },
});
