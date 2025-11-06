# Reddit News - Application React Native

Une application mobile pour afficher les articles d'actualités de Reddit avec différentes informations.

## Fonctionnalités

- 📰 Affichage des articles Reddit populaires depuis 12 subreddits différents
- 🏆 **Système de ranking avancé** : Classement par engagement, trending, score, commentaires ou récence
- 📊 **Affichage du rang** : Badges pour les top 3 articles (🥇🥈🥉) et indicateurs visuels
- 📱 **Vibrations haptiques** : Feedback tactile pour toutes les interactions
- 🎨 **Interface moderne optimisée** : Design épuré avec animations et ombres
- 🔍 Informations détaillées : titre, auteur, score, nombre de commentaires, date de publication
- 📱 Support iOS, Android et Web
- 🔄 Pull-to-refresh pour actualiser les articles
- 🖼️ Affichage des miniatures d'images
- 🔗 Ouverture des articles dans le navigateur ou sur Reddit
- 🎯 **12 catégories** : Actualités, Monde, Tech, Science, Politique, Business, Sports, Divertissement, Gaming, Code, Espace, Futur

## Prérequis

- Node.js (version 14 ou supérieure)
- npm ou yarn
- Expo CLI (installé automatiquement avec npx)

## Installation

```bash
cd reddit-news
npm install
```

## Démarrage

```bash
npm start
```

Puis choisissez votre plateforme :
- Appuyez sur `a` pour Android (nécessite un émulateur ou un appareil connecté)
- Appuyez sur `i` pour iOS (nécessite macOS et Xcode)
- Appuyez sur `w` pour Web (ouvre dans le navigateur)

Ou utilisez directement :
```bash
npm run android   # Pour Android
npm run ios       # Pour iOS
npm run web       # Pour Web
```

## Structure du projet

```
reddit-news/
  src/
    types/
      reddit.ts              # Types TypeScript pour les données Reddit
    services/
      redditApi.ts           # Service API pour récupérer les articles Reddit
      rankingService.ts      # Service de ranking et classement des articles
    utils/
      haptics.ts             # Utilitaires pour les vibrations haptiques
    components/
      ArticleCard.tsx        # Composant pour afficher un article dans la liste
    screens/
      HomeScreen.tsx         # Écran principal avec la liste des articles
      ArticleDetailScreen.tsx # Écran de détails d'un article
  App.tsx                    # Point d'entrée de l'application avec navigation
  assets/                    # Images et icônes de l'application
```

## Fonctionnalités détaillées

### Écran principal (HomeScreen)
- Liste des articles avec pull-to-refresh
- **Sélecteur de ranking** : Choisissez comment classer les articles (engagement, trending, score, commentaires, récent)
- **12 catégories de subreddits** avec icônes : Actualités, Monde, Tech, Science, Politique, Business, Sports, Divertissement, Gaming, Code, Espace, Futur
- **Affichage du rang** : Badges visuels pour les top articles (médaille pour top 3, étoile pour top 10)
- Affichage des informations essentielles : titre, auteur, score, commentaires, date
- Miniatures d'images quand disponibles
- **Vibrations haptiques** lors des interactions

### Écran de détails (ArticleDetailScreen)
- Affichage complet de l'article avec rang affiché
- Statistiques détaillées (score, commentaires, source)
- Boutons pour ouvrir l'article ou le voir sur Reddit avec vibrations
- Affichage du contenu texte si disponible
- Design optimisé avec ombres et espacements améliorés

### Système de Ranking
- **Engagement** : Score basé sur upvotes, commentaires et récence
- **Trending** : Articles qui montent rapidement
- **Score** : Classement par nombre d'upvotes
- **Commentaires** : Classement par nombre de commentaires
- **Récent** : Articles les plus récents

## API utilisée

L'application utilise l'API publique de Reddit (sans authentification) :
- Endpoint : `https://www.reddit.com/r/{subreddit}/hot.json`
- Documentation : https://www.reddit.com/dev/api/

## Nouvelles fonctionnalités

### Système de Ranking
L'application classe automatiquement les articles selon différents critères :
- **Engagement** : Combine score, commentaires et récence pour trouver les articles les plus engageants
- **Trending** : Identifie les articles qui montent rapidement
- **Score** : Simple classement par upvotes
- **Commentaires** : Classement par nombre de commentaires
- **Récent** : Articles les plus récents en premier

### Vibrations Haptiques
- Vibrations légères pour les interactions simples (clics, navigation)
- Vibrations moyennes pour les changements de catégorie/ranking
- Vibrations de succès lors du chargement des articles

### Interface Optimisée
- Design moderne avec ombres et bordures arrondies
- Badges visuels pour les top articles (🥇🥈🥉 pour top 3, ⭐ pour top 10)
- Couleurs différenciées selon le rang
- Animations et transitions fluides
- Meilleure lisibilité avec espacements optimisés

## Notes

- Les assets (icônes, splash screen) doivent être ajoutés dans le dossier `assets/`
- L'application nécessite `expo-haptics` pour les vibrations (installé automatiquement)
- Les vibrations fonctionnent sur iOS et Android (pas sur Web)
- Certains articles peuvent contenir du contenu NSFW (marqué automatiquement)

