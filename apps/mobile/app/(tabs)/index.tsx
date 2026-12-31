import { View, Text, StyleSheet } from 'react-native';
import { ServerStatus } from '@/components/ServerStatus';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.message}>Start prompting now to make changes</Text>
      <ServerStatus />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  message: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
});