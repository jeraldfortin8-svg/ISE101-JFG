
import { StyleSheet, View } from 'react-native';

import AnnouncementPanel from '../components/AnnouncementPanel';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <AnnouncementPanel />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FB',
  },
});
