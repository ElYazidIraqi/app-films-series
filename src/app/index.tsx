import React from 'react';
import { StyleSheet, Text, View, Pressable, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { INITIAL_MOVIES } from '../data/movies';

export default function HomeScreen() {
  const router = useRouter();

  // Calcul automatique des statistiques demandées par le prof
  const totalTitles = INITIAL_MOVIES.length;
  const totalMovies = INITIAL_MOVIES.filter(m => m.type === 'movie').length;
  const totalSeries = INITIAL_MOVIES.filter(m => m.type === 'series').length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* En-tête de l'application */}
        <Text style={styles.appName}>🎬 CineSeries App</Text>
        <Text style={styles.description}>
          Découvrez, gérez vos favoris et partagez vos meilleures recommandations de films et de séries.
        </Text>

        {/* Section Statistiques */}
        <Text style={styles.sectionTitle}>Statistiques de l'application</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{totalTitles}</Text>
            <Text style={styles.statLabel}>Titres au total</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{totalMovies}</Text>
            <Text style={styles.statLabel}>Films</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{totalSeries}</Text>
            <Text style={styles.statLabel}>Séries</Text>
          </View>
        </View>

        {/* Boutons d'accès principaux */}
        <Pressable
          style={styles.primaryButton}
          onPress={() => router.push('/catalog')}
        >
          <Text style={styles.buttonText}>🔍 Voir le Catalogue</Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push('/recommend')}
        >
          <Text style={styles.buttonText}>✍ Faire une Recommandation</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f8fb',
  },
  content: {
    padding: 24,
    justifyContent: 'center',
    flex: 1,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#212529',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#6c757d',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#495057',
    marginBottom: 16,
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 40,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007BFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6c757d',
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: '#007BFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  secondaryButton: {
    backgroundColor: '#28a745',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});