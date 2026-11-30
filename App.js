import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Scrollfighter, ScrollView } from 'react-native';

export default function App() {
  // State to manage which screen we are on: 'checkin' or 'routine'
  const [currentScreen, setCurrentScreen] = useState('checkin');
  const [selectedEnergy, setSelectedEnergy] = useState(null);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Handle energy selection and move to routine screen
  const handleEnergySelect = (level) => {
    setSelectedEnergy(level);
    setCurrentScreen('routine');
  };

  return (
    <SafeAreaView style={styles.container}>
      {currentScreen === 'checkin' ? (
        // --- SCREEN 1: ENERGY LEVEL CHECK-IN ---
        <View style={styles.card}>
          <Text style={styles.welcomeBack}>Welcome back! Nothing has been lost.</Text>
          <Text style={styles.title}>How much capacity do you have today?</Text>
          <Text style={styles.subtitle}>Recovery &gt; Consistency. Let's match your routine to your energy.</Text>
          
          <TouchableOpacity 
            style={[styles.energyButton, { backgroundColor: '#e0f2fe' }]} 
            onPress={() => handleEnergySelect('Baseline (Minimum Viable)')}
          >
            <Text style={[styles.energyButtonText, { color: '#0369a1' }]}>🌱 Baseline (Minimum Viable)</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.energyButton, { backgroundColor: '#fef3c7' }]} 
            onPress={() => handleEnergySelect('Low Energy')}
          >
            <Text style={[styles.energyButtonText, { color: '#b45309' }]}>🔋 Low Energy (Shorter steps)</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.energyButton, { backgroundColor: '#dcfce7' }]} 
            onPress={() => handleEnergySelect('Medium / High Energy')}
          >
            <Text style={[styles.energyButtonText, { color: '#15803d' }]}>⚡ Medium / High Energy</Text>
          </TouchableOpacity>

          <Text style={styles.quote}>"You don't need more discipline. You need evidence that you can trust yourself."</Text>
        </View>
      ) : (
        // --- SCREEN 2: ROUTINE & MICRO-STEPS SCREEN ---
        <View style={styles.card}>
          <TouchableOpacity onPress={() => setCurrentScreen('checkin')} style={styles.backButton}>
            <Text style={styles.backButtonText}>← Change Energy</Text>
          </TouchableOpacity>

          <Text style={styles.modeIndicator}>Mode: {selectedEnergy}</Text>
          <Text style={styles.title}>Today's Breakdown</Text>
          <Text style={styles.subtitle}>Let's shorten the gap. Just focus on step one.</Text>
          
          <View style={styles.taskContainer}>
            <Text style={styles.taskItem}>📍 Sit at your desk</Text>
            <Text style={styles.taskItem}>📖 Open your book</Text>
            <Text style={styles.taskItem}>🧘‍♂️ Take a deep breath</Text>
            <Text style={styles.taskItemActive}>✅ Read first paragraph (5 min)</Text>
          </View>

          <Text style={styles.timer}>05:00</Text>
          
          <TouchableOpacity 
            style={styles.actionButton} 
            onPress={() => setIsTimerRunning(!isTimerRunning)}
          >
            <Text style={styles.actionButtonText}>
              {isTimerRunning ? 'Pause Session' : 'Start 5-Min Micro-Session'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f9',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 24,
    alignItems: 'center',
    width: '100%',
    maxWidth: 380,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  welcomeBack: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0284c7',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 18,
  },
  energyButton: {
    width: '100%',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  energyButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  quote: {
    fontSize: 12,
    fontStyle: 'italic',
    color: '#888',
    textAlign: 'center',
    marginTop: 16,
    paddingHorizontal: 10,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  backButtonText: {
    color: '#0284c7',
    fontSize: 14,
    fontWeight: '600',
  },
  modeIndicator: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748b',
    backgroundColor: '#f1f5f9',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
    marginBottom: 8,
    overflow: 'hidden',
  },
  taskContainer: {
    width: '100%',
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
  },
  taskItem: {
    fontSize: 14,
    color: '#64748b',
    paddingVertical: 4,
  },
  taskItemActive: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0f172a',
    paddingVertical: 4,
  },
  timer: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 20,
  },
  actionButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
});
