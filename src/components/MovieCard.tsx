import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { Movie } from '../types/movie';

type MovieCardProps = {
  movie: Movie;
  onPress: () => void;
  onToggleFavorite: () => void;
};

export function MovieCard({ movie, onPress, onToggleFavorite }: MovieCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.infoContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{movie.title}</Text>
          <Pressable onPress={onToggleFavorite} style={styles.favoriteButton}>
            <Text style={styles.favoriteText}>{movie.isFavorite ? '❤️' : '🤍'}</Text>
          </Pressable>
        </View>

        <Text style={styles.subtitle}>De {movie.creator} ({movie.releaseYear})</Text>
        <Text style={styles.details}>Genre : {movie.genre} | Note : {movie.rating}/5</Text>
        <Text style={styles.type}>
          {movie.type === 'movie' ? `🎬 Film (${movie.durationMinutes} min)` : `📺 Série (${movie.seasonsCount} saisons)`}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  infoContainer: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  details: {
    fontSize: 14,
    marginTop: 4,
  },
  type: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
    color: '#007BFF',
  },
  favoriteButton: {
    padding: 4,
  },
  favoriteText: {
    fontSize: 20,
  },
});