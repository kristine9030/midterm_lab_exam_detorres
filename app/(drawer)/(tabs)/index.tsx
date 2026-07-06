import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { ScreenHeader } from '@/components/screen-header';
import { StatusBadge } from '@/components/status-badge';
import { FEED_POSTS, type FeedPost } from '@/constants/feed-data';
import { useAppTheme, type AppColors } from '@/contexts/theme-context';

function FeedPostCard({ post, onPress, colors }: { post: FeedPost; onPress: () => void; colors: AppColors }) {
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.7}>
      <View style={styles.cardHeader}>
        <View style={[styles.avatar, { backgroundColor: colors.surfaceAlt }]}>
          <Ionicons name={post.icon} size={20} color={colors.textSecondary} />
        </View>
        <View style={styles.cardHeaderText}>
          <Text style={[styles.name, { color: colors.text }]}>{post.name}</Text>
          <Text style={[styles.role, { color: colors.textSecondary }]}>{post.role}</Text>
        </View>
        <Text style={[styles.time, { color: colors.textSecondary }]}>{post.time}</Text>
      </View>
      <Text style={[styles.message, { color: colors.headerText }]}>{post.message}</Text>
      <StatusBadge status={post.status} />
    </TouchableOpacity>
  );
}

export default function FeedScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Medical App" />
      <FlatList
        data={FEED_POSTS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={[styles.composer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.composerLabel, { color: colors.textSecondary }]}>MEDICAL UPDATE</Text>
            <View style={[styles.composerRow, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
              <Ionicons name="medkit-outline" size={20} color={colors.textSecondary} />
              <TextInput
                style={[styles.composerInput, { color: colors.headerText }]}
                placeholder="Mag-post ng clinical note o status alert..."
                placeholderTextColor={colors.placeholder}
                editable={false}
              />
            </View>
            <View style={styles.addLogButton}>
              <Ionicons name="add" size={16} color="#fff" />
              <Text style={styles.addLogText}>Add Log</Text>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <FeedPostCard
            post={item}
            colors={colors}
            onPress={() => router.push({ pathname: '/details', params: { id: item.id } })}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  listContent: { padding: 16, paddingBottom: 32 },
  composer: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  composerLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8A96A3',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  composerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E1E5EA',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  composerInput: {
    flex: 1,
    fontSize: 13,
    color: '#33414D',
  },
  addLogButton: {
    alignSelf: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#1878C9',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 10,
  },
  addLogText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1E5EA',
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EAEEF1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHeaderText: { flex: 1 },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#12305C',
  },
  role: {
    fontSize: 11,
    color: '#8A96A3',
    marginTop: 1,
  },
  time: {
    fontSize: 11,
    color: '#8A96A3',
  },
  message: {
    fontSize: 13,
    color: '#33414D',
    lineHeight: 19,
    marginTop: 10,
  },
});
