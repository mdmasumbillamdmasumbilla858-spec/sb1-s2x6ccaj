import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Dumbbell } from 'lucide-react-native';

export const LogoComponent: React.FC = () => {
  return (
    <View style={styles.logoContainer}>
      <View style={styles.logoIcon}>
        <Dumbbell size={24} color="#FFFFFF" />
      </View>
      <View style={styles.logoText}>
        <Text style={styles.logoTitle}>FitHome</Text>
        <Text style={styles.logoSubtitle}>Workout Anywhere</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  logoText: {
    gap: 2,
  },
  logoTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1A1A1A',
    letterSpacing: -0.5,
  },
  logoSubtitle: {
    fontSize: 11,
    fontWeight: '500',
    color: '#FF6B35',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});