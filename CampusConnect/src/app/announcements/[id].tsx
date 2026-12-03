import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { getAnnouncementById } from '@/services/announcementUtils';

export default function AnnouncementDetailsScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const announcement = typeof id === 'string' ? getAnnouncementById(id) : undefined;

  if (!announcement) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Announcement not found</Text>
        <Text style={styles.description}>
          This announcement may have been removed or the link may be incorrect.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{announcement.title}</Text>
      <Text style={styles.category}>Category: {announcement.category}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    padding: 24,
    backgroundColor: '#F4F7FB',
  },
  title: {
    color: '#0F172A',
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 32,
    marginBottom: 12,
  },
  category: {
    color: '#475569',
    fontSize: 16,
  },
  description: {
    color: '#475569',
    fontSize: 16,
    lineHeight: 24,
  },
});
