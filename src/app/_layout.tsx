import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      {/* Écran d'accueil sans en-tête */}
      <Stack.Screen name="index" options={{ headerShown: false }} />

      {/* Les autres écrans auront un joli bouton "Retour" automatique en haut */}
      <Stack.Screen name="catalog" options={{ title: 'Catalogue des films & séries' }} />
      <Stack.Screen name="detail" options={{ title: 'Fiche Détail' }} />
      <Stack.Screen name="recommend" options={{ title: 'Proposer une Recommandation' }} />
    </Stack>
  );
}