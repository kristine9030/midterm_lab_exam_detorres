import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { StatusBadge } from '@/components/status-badge';
import { FEED_POSTS } from '@/constants/feed-data';
import { useAppTheme } from '@/contexts/theme-context';

export default function DetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const post = FEED_POSTS.find((item) => item.id === id) ?? FEED_POSTS[0];
  const { colors } = useAppTheme();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} hitSlop={12}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Log Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.avatar, { backgroundColor: colors.surfaceAlt }]}>
            <Ionicons name={post.icon} size={28} color={colors.textSecondary} />
          </View>
          <Text style={[styles.name, { color: colors.text }]}>{post.name}</Text>
          <Text style={[styles.role, { color: colors.textSecondary }]}>{post.role}</Text>
          <Text style={[styles.time, { color: colors.textSecondary }]}>{post.time}</Text>

          <StatusBadge status={post.status} />

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>CLINICAL NOTE</Text>
          <Text style={[styles.message, { color: colors.headerText }]}>{post.message}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const BLUE = '#1878C9';

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F6F8' },
  header: {
    backgroundColor: BLUE,
    height: 56,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
  content: { padding: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1E5EA',
    padding: 20,
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#EAEEF1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#12305C',
    marginTop: 12,
  },
  role: {
    fontSize: 12,
    color: '#8A96A3',
    marginTop: 2,
  },
  time: {
    fontSize: 11,
    color: '#8A96A3',
    marginTop: 4,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E1E5EA',
    alignSelf: 'stretch',
    marginVertical: 18,
  },
  sectionLabel: {
    alignSelf: 'flex-start',
    fontSize: 12,
    fontWeight: '700',
    color: '#8A96A3',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  message: {
    fontSize: 14,
    color: '#33414D',
    lineHeight: 21,
  },
});
