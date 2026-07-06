import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import type { FeedStatus } from '@/constants/feed-data';

export function StatusBadge({ status }: { status: FeedStatus }) {
  const isCritical = status === 'critical';

  return (
    <View style={[styles.badge, isCritical ? styles.critical : styles.nominal]}>
      <Ionicons
        name={isCritical ? 'warning' : 'checkmark-circle'}
        size={12}
        color={isCritical ? '#B3261E' : '#1E7A3E'}
      />
      <Text style={[styles.text, isCritical ? styles.criticalText : styles.nominalText]}>
        {isCritical ? 'CRITICAL ANOMALY' : 'STATUS NOMINAL'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    marginTop: 12,
  },
  critical: {
    borderColor: '#F3B7B2',
    backgroundColor: '#FDECEA',
  },
  nominal: {
    borderColor: '#B7E2C4',
    backgroundColor: '#EAF7EE',
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
  },
  criticalText: { color: '#B3261E' },
  nominalText: { color: '#1E7A3E' },
});
