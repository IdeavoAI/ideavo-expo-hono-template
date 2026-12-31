import { useEffect, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { getHealth } from '@/lib/api';

const LABELS = {
  checking: 'Checking server...',
  online: 'Server connected',
  offline: 'Server not reachable',
};

export function ServerStatus() {
  const [status, setStatus] = useState<keyof typeof LABELS>('checking');

  useEffect(() => {
    getHealth()
      .then(() => setStatus('online'))
      .catch(() => setStatus('offline'));
  }, []);

  return <Text style={styles.text}>{LABELS[status]}</Text>;
}

const styles = StyleSheet.create({
  text: {
    marginTop: 12,
    fontSize: 14,
    color: '#666',
  },
});
