import React, { useState } from 'react';
import { StyleSheet, Text, View, Pressable, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { INITIAL_MOVIES } from '../data/movies';

export default function DetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const movieData = INITIAL_MOVIES.find(m => m.id === id);
  const [isFavorite, setIsFavorite] = useState(movieData?.isFavorite || false);

  if (!movieData) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Œuvre introuvable.</Text>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Retour</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>← Retour au catalogue</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.title}>{movieData.title}</Text>
        <Text style={styles.creator}>Créé par : {movieData.creator}</Text>
        <Text style={styles.info}>Année de sortie : {movieData.releaseYear}</Text>
        <Text style={styles.info}>Genre : {movieData.genre}</Text>
        <Text style={styles.info}>Note : {movieData.rating} / 5</Text>
        <Text style={styles.info}>
          {movieData.type === 'movie' ? `Durée : ${movieData.durationMinutes} minutes` : `Nombre de saisons : ${movieData.seasonsCount}`}
        </Text>

        <Text style={styles.sectionTitle}>Résumé :</Text>
        <Text style={styles.description}>{movieData.description}</Text>

        <Text style={styles.sectionTitle}>Tags :</Text>
        <View style={styles.tagsContainer}>
          {movieData.tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>#{tag}</Text>
            </View>
          ))}
        </View>

        <Pressable
          style={[styles.favoriteButton, isFavorite && styles.favoriteButtonActive]}
          onPress={() => setIsFavorite(!isFavorite)}
        >
          <Text style={styles.favoriteButtonText}>
            {isFavorite ? '❤️ Dans mes favoris' : '🤍 Ajouter aux favoris'}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f4f8fb',
  },
  backButton: {
    marginBottom: 16,
  },
  backButtonText: {
    color: '#007BFF',
    fontSize: 16,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  creator: {
    fontSize: 16,
    color: '#555',
    marginBottom: 4,
  },
  info: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#444',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  tag: {
    backgroundColor: '#e9ecef',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  tagText: {
    fontSize: 13,
    color: '#495057',
  },
  errorText: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
    marginTop: 40,
  },
  favoriteButton: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#ced4da',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 16,
  },
  favoriteButtonActive: {
    backgroundColor: '#ffe3e3',
    borderColor: '#ffa8a8',
  },
  favoriteButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});