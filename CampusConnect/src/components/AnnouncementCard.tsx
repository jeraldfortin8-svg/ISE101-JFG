import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type AnnouncementCardProps = {
  id: string;
  title: string;
  category: string;
  read: boolean;
  onMarkRead: () => void;
};

export default function AnnouncementCard({
  id,
  title,
  category,
  read,
  onMarkRead,
}: AnnouncementCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.category}>Category: {category}</Text>
      <Text style={styles.status}>Status: {read ? 'Read' : 'Unread'}</Text>

      <Link href={{ pathname: '/announcements/[id]', params: { id } }} asChild>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={`View details for ${title}`}
          style={({ pressed }) => [styles.detailsLink, pressed && styles.buttonPressed]}
        >
          <Text style={styles.detailsLinkText}>View details</Text>
        </Pressable>
      </Link>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Mark ${title} as ${read ? 'unread' : 'read'}`}
        accessibilityHint="Updates this announcement's read status."
        onPress={onMarkRead}
        style={({ pressed }) => [
          styles.button,
          read && styles.buttonSecondary,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>{read ? 'Mark as Unread' : 'Mark as Read'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#D9E2EC',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  category: {
    fontSize: 14,
    color: '#475569',
  },
  status: {
    fontSize: 14,
    color: '#334155',
    marginTop: 6,
    marginBottom: 8,
  },
  detailsLink: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    minHeight: 44,
    paddingVertical: 10,
    paddingHorizontal: 4,
    marginBottom: 8,
  },
  detailsLinkText: {
    color: '#174A7E',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#2563EB',
    borderRadius: 8,
    minHeight: 44,
    paddingVertical: 12,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSecondary: {
    backgroundColor: '#475569',
  },
  buttonPressed: {
    opacity: 0.75,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
