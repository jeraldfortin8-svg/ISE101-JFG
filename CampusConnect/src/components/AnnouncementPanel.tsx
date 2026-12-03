import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import AnnouncementCard from './AnnouncementCard';
import SectionHeading from './SectionHeading';

type AnnouncementItem = {
  id: string;
  title: string;
  category: string;
  read: boolean;
};

const initialAnnouncements: AnnouncementItem[] = [
  { id: 'ANN-001', title: 'Enrollment Reminder', category: 'Academic', read: false },
  { id: 'ANN-002', title: 'Sports Festival Announcement', category: 'Events', read: false },
  { id: 'ANN-003', title: 'Campus Clean-up Drive', category: 'Community', read: true },
];

export default function AnnouncementPanel() {
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(initialAnnouncements);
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
          <SectionHeading
            title="Campus Connect"
            subtitle="Your campus updates, all in one place."
          />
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
