import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { sampleAnnouncements } from '../services/announcementUtils';
import type { Announcement } from '../types/announcement';
import AnnouncementCard from './AnnouncementCard';
import SectionHeading from './SectionHeading';

type AnnouncementPanelProps = {
  showIntro?: boolean;
};

export default function AnnouncementPanel({ showIntro = true }: AnnouncementPanelProps) {
  const [announcements, setAnnouncements] = useState<Announcement[]>(() =>
    sampleAnnouncements.map((announcement) => ({ ...announcement }))
  );
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 250);

    return () => clearTimeout(timer);
  }, []);

  const unreadCount = announcements.filter((announcement) => !announcement.read).length;

  const handleMarkRead = (id: string) => {
    setAnnouncements((currentAnnouncements) =>
      currentAnnouncements.map((announcement) =>
        announcement.id === id ? { ...announcement, read: !announcement.read } : announcement
      )
    );
  };

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.listContent}
      data={announcements}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <View>
          {showIntro && (
            <SectionHeading
              title="Campus Connect"
              subtitle="Your campus updates, all in one place."
            />
          )}
          <View style={styles.panelHeader}>
            <Text style={styles.heading}>Campus Announcements</Text>
            <Text style={styles.counter}>Unread announcements: {unreadCount}</Text>
            <Text style={styles.status}>
              Status: {isReady ? 'Ready for updates' : 'Syncing updates...'}
            </Text>
          </View>
        </View>
      }
      renderItem={({ item }) => (
        <AnnouncementCard
          id={item.id}
          title={item.title}
          category={item.category}
          read={item.read}
          onMarkRead={() => handleMarkRead(item.id)}
        />
      )}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  listContent: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 32,
  },
  panelHeader: {
    paddingTop: 4,
    paddingBottom: 16,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 10,
  },
  counter: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2563EB',
    marginBottom: 6,
  },
  status: {
    fontSize: 13,
    color: '#475569',
  },
});
