import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useAuth } from '@/features/auth/hooks/useAuth';
import type { RootStackParamList } from '@/navigation/types/routes';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { login, isLoading, error } = useAuth();

  const handleIdentityLogin = async () => {
    const session = await login();
    if (session) {
      navigation.replace('Home', { user: session.user });
    }
  };

  return (
    <View style={styles.root}>
      <View style={styles.card}>
        {/* Header */}
        <Text style={styles.eyebrow}>Development</Text>
        <Text style={styles.title}>Sign in</Text>
        <Text style={styles.subtitle}>
          Tap the button below to simulate an identity provider login.
        </Text>

        {/* Error message */}
        {error && (
          <View style={styles.errorBanner}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Identity login button */}
        <TouchableOpacity
          style={[styles.button, isLoading && styles.buttonDisabled]}
          onPress={handleIdentityLogin}
          disabled={isLoading}
          activeOpacity={0.8}
        >
          {isLoading ? (
            <>
              <ActivityIndicator color="#ffffff" style={styles.spinner} />
              <Text style={styles.buttonText}>Signing in...</Text>
            </>
          ) : (
            <Text style={styles.buttonText}>Login with Identity</Text>
          )}
        </TouchableOpacity>

        {/* TODO (Phase 3+): Replace button above with react-native-app-auth authorize() call.
            See src/features/auth/services/mockIdentityAuthService.ts for integration notes. */}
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
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 28,
    width: '100%',
  },
  eyebrow: {
    color: '#0369a1',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  title: {
    color: '#0f172a',
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 6,
  },
  subtitle: {
    color: '#64748b',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 28,
  },
  errorBanner: {
    backgroundColor: '#fef2f2',
    borderColor: '#fecaca',
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 16,
    padding: 12,
  },
  errorText: {
    color: '#dc2626',
    fontSize: 14,
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#0284c7',
    borderRadius: 12,
    flexDirection: 'row',
    height: 50,
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  spinner: {
    marginRight: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
