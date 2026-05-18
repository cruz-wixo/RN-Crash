import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootStackParamList } from '@/navigation/types/routes';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ route, navigation }: Props) {
  const { user } = route.params;

  return (
    <View style={styles.root}>
      <View style={styles.card}>
        <Text style={styles.welcome}>Welcome to the app</Text>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.replace('Login')}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Sign out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    backgroundColor: '#f4f7fb',
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 32,
    width: '100%',
  },
  welcome: {
    color: '#0f172a',
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  name: {
    color: '#0f172a',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  email: {
    color: '#64748b',
    fontSize: 14,
    marginBottom: 28,
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
    height: 46,
    justifyContent: 'center',
    width: '100%',
  },
  buttonText: {
    color: '#ef4444',
    fontSize: 15,
    fontWeight: '700',
  },
});
