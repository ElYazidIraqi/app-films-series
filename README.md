#  CineSeries App

##  Description du projet
CineSeries est une application mobile développée avec React Native, Expo et TypeScript. Elle permet de parcourir un catalogue local de films et de séries, d'effectuer des recherches et des filtrages croisés, de consulter les fiches détaillées de chaque œuvre, de gérer ses favoris et de soumettre une recommandation via un formulaire sécurisé.

##  Fonctionnalités réalisées
* **Écran d'accueil :** Présentation globale de l'application et affichage de 3 statistiques dynamiques calculées en temps réel (Nombre total de titres, nombre de films, nombre de séries).
* **Catalogue complet :** Affichage fluide sous forme de liste avec le composant `FlatList` et utilisation de cartes personnalisées (`MovieCard`).
* **Recherche & Filtres :** Recherche textuelle multi-critères (titre, créateur, genre, tag) combinée simultanément avec des filtres par type (Tous, Films, Séries). Gestion dynamique du nombre de résultats et affichage d'un message d'erreur si aucun résultat n'est trouvé.
* **Écran détail :** Affichage exhaustif des informations d'une œuvre (synopsis, tags, notes) avec boutons fonctionnels de retour et de gestion d'état des favoris.
* **Formulaire de recommandation :** Formulaire complet avec vérification stricte des données (champs obligatoires, note de 0 à 5, commentaire de minimum 20 caractères) et gestion des retours utilisateur (messages de succès ou d'erreur).
  Commandes
##   d'installation et de lancement

1. **Installer les dépendances du projet :**
   ```bash
   npm install