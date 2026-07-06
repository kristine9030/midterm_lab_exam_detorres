import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/contexts/auth-context';

export default function WelcomeScreen() {
  const { login } = useAuth();

  return (
    <View style={styles.root}>
      <SafeAreaView edges={['top']} style={styles.header}>
        <Text style={styles.headerText}>MIDTERM LABORATORY EXAM</Text>
      </SafeAreaView>

      <View style={styles.body}>
        <Text style={styles.heart}>❤️</Text>
        <Text style={styles.title}>HealthTrack Enterprise</Text>
        <Text style={styles.subtitle}>
          Real-time vitals checking metrics and structural logging framework for regional ward clinics.
        </Text>

        <TouchableOpacity style={styles.button} onPress={login} accessibilityLabel="Get Started">
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>

      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <Text style={styles.footerText}>BATANGAS STATE UNIVERSITY - CICS</Text>
        <Text style={styles.footerSubText}>Midterm Lab Exam - Mobile App Development (2026)</Text>
      </SafeAreaView>
    </View>
  );
}

const BLUE = '#1877F2';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: BLUE,
  },
  headerText: {
    color: '#fff',
    fontWeight: '700',
    letterSpacing: 1,
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 16,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  heart: {
    fontSize: 56,
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0b387b',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#5A6B7A',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
  },
  button: {
    backgroundColor: BLUE,
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 12,
  },
  footerText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8A96A3',
  },
  footerSubText: {
    fontSize: 10,
    color: '#B0BAC4',
    marginTop: 2,
  },
});
