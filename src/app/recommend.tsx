import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function RecommendScreen() {
  const router = useRouter();

  // États pour stocker ce que l'utilisateur tape
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'movie' | 'series'>('movie');
  const [genre, setGenre] = useState('');
  const [creator, setCreator] = useState('');
  const [year, setYear] = useState('');
  const [rating, setRating] = useState('');
  const [comment, setComment] = useState('');

  // États pour les messages de validation
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Fonction appelée quand on clique sur Envoyer
  const handleSubmit = () => {
    // 1. On réinitialise les messages
    setErrorMessage('');
    setSuccessMessage('');

    // 2. Validation : Champs obligatoires
    if (!title || !genre || !year || !creator || !rating || !comment) {
      setErrorMessage('❌ Veuillez remplir tous les champs obligatoires.');
      return;
    }

    // 3. Validation : Note entre 0 et 5
    const ratingNum = parseFloat(rating);
    if (isNaN(ratingNum) || ratingNum < 0 || ratingNum > 5) {
      setErrorMessage('❌ La note doit être un nombre compris entre 0 et 5.');
      return;
    }

    // 4. Validation : Commentaire de 20 caractères min
    if (comment.length < 20) {
      setErrorMessage('❌ Le commentaire doit faire au moins 20 caractères.');
      return;
    }

    // 5. Si tout est bon : Succès !
    setSuccessMessage(`✅ Merci ! Votre recommandation pour "${title}" a bien été ajoutée.`);

    // On vide le formulaire pour faire propre
    setTitle('');
    setGenre('');
    setCreator('');
    setYear('');
    setRating('');
    setComment('');
  };

  return (
    <ScrollView style={styles.container}>
      {/* Bouton Retour */}
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>⬅ Retour à l'accueil</Text>
      </Pressable>

      <Text style={styles.pageTitle}>Recommander une œuvre</Text>

      {/* Affichage des messages d'erreur ou de succès */}
      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
      {successMessage ? <Text style={styles.successText}>{successMessage}</Text> : null}

      {/* Formulaire */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Titre *</Text>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Ex: Inception" />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Type *</Text>
        <View style={styles.typeSelector}>
          <Pressable
            style={[styles.typeBtn, type === 'movie' && styles.typeBtnActive]}
            onPress={() => setType('movie')}
          >
            <Text style={[styles.typeBtnText, type === 'movie' && styles.typeBtnTextActive]}>Film</Text>
          </Pressable>
          <Pressable
            style={[styles.typeBtn, type === 'series' && styles.typeBtnActive]}
            onPress={() => setType('series')}
          >
            <Text style={[styles.typeBtnText, type === 'series' && styles.typeBtnTextActive]}>Série</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Genre *</Text>
        <TextInput style={styles.input} value={genre} onChangeText={setGenre} placeholder="Ex: Science-fiction" />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Réalisateur / Créateur *</Text>
        <TextInput style={styles.input} value={creator} onChangeText={setCreator} placeholder="Ex: Christopher Nolan" />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Année *</Text>
        <TextInput style={styles.input} value={year} onChangeText={setYear} placeholder="Ex: 2010" keyboardType="numeric" />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Note (0 à 5) *</Text>
        <TextInput style={styles.input} value={rating} onChangeText={setRating} placeholder="Ex: 4.5" keyboardType="numeric" />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Commentaire (min. 20 caractères) *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={comment}
          onChangeText={setComment}
          placeholder="Pourquoi recommandez-vous cette œuvre ?"
          multiline
          numberOfLines={4}
        />
      </View>

      {/* Bouton de soumission */}
      <Pressable style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>Envoyer la recommandation</Text>
      </Pressable>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f8fb',
    padding: 16,
  },
  backButton: {
    marginBottom: 16,
    paddingVertical: 8,
  },
  backButtonText: {
    color: '#007BFF',
    fontSize: 16,
    fontWeight: '600',
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 24,
  },
  errorText: {
    backgroundColor: '#ffe3e3',
    color: '#c92a2a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    fontWeight: 'bold',
  },
  successText: {
    backgroundColor: '#d3f9d8',
    color: '#2b8a3e',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    fontWeight: 'bold',
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ced4da',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 8,
  },
  typeBtn: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ced4da',
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  typeBtnActive: {
    backgroundColor: '#007BFF',
    borderColor: '#007BFF',
  },
  typeBtnText: {
    fontSize: 16,
    color: '#495057',
    fontWeight: '600',
  },
  typeBtnTextActive: {
    color: 'white',
  },
  submitButton: {
    backgroundColor: '#28a745',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bottomPadding: {
    height: 40,
  },
});