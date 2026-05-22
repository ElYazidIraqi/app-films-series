import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';

// Imports sécurisés en chemins relatifs :
import { INITIAL_MOVIES } from '../data/movies';
import { MovieCard } from '../components/MovieCard'; // Attention au M majuscule de MovieCard !
import { Movie, MovieType } from '../types/movie';
export default function CatalogScreen() {
  const router = useRouter();

  // États pour gérer les données, la recherche et les filtres
  const [movies, setMovies] = useState<Movie[]>(INITIAL_MOVIES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<MovieType | 'all'>('all');

  // Gestion de l'action favori (Inversion de l'état au clic)
  const toggleFavorite = (id: string) => {
    setMovies(prevMovies =>
      prevMovies.map(movie =>
        movie.id === id ? { ...movie, isFavorite: !movie.isFavorite } : movie
      )
    );
  };

  // Logique de filtrage croisée (Recherche + Type de média)
  const filteredMovies = movies.filter(movie => {
    const matchesSearch =
      movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.creator.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType = selectedType === 'all' || movie.type === selectedType;

    return matchesSearch && matchesType;
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Barre de Recherche */}
      <TextInput
        style={styles.searchBar}
        placeholder="Rechercher un film, genre, réalisateur..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* Boutons de Filtres de Type */}
      <View style={styles.filterRow}>
        <Pressable
          style={[styles.filterButton, selectedType === 'all' && styles.activeFilter]}
          onPress={() => setSelectedType('all')}
        >
          <Text style={[styles.filterText, selectedType === 'all' && styles.activeFilterText]}>Tous</Text>
        </Pressable>
        <Pressable
          style={[styles.filterButton, selectedType === 'movie' && styles.activeFilter]}
          onPress={() => setSelectedType('movie')}
        >
          <Text style={[styles.filterText, selectedType === 'movie' && styles.activeFilterText]}>Films</Text>
        </Pressable>
        <Pressable
          style={[styles.filterButton, selectedType === 'series' && styles.activeFilter]}
          onPress={() => setSelectedType('series')}
        >
          <Text style={[styles.filterText, selectedType === 'series' && styles.activeFilterText]}>Séries</Text>
        </Pressable>
      </View>

      {/* Nombre de résultats trouvés */}
      <Text style={styles.resultsCount}>
        {filteredMovies.length} {filteredMovies.length > 1 ? 'résultats trouvés' : 'résultat trouvé'}
      </Text>

      {/* Liste Principale via FlatList */}
      <FlatList
        data={filteredMovies}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MovieCard
            movie={item}
            onPress={() => router.push({ pathname: '/detail', params: { id: item.id } })}
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>❌ Aucun film ou série ne correspond à votre recherche.</Text>
          </View>
        }
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f8fb',
    padding: 16,
  },
  searchBar: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ced4da',
    fontSize: 16,
    marginBottom: 12,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  filterButton: {
    flex: 1,
    backgroundColor: '#e9ecef',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeFilter: {
    backgroundColor: '#007BFF',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
  },
  activeFilterText: {
    color: 'white',
  },
  resultsCount: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 12,
    fontWeight: '500',
  },
  listContainer: {
    paddingBottom: 24,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#6c757d',
    textAlign: 'center',
  },
});