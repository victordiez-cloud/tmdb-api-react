# 🎬 TMDB Mini Netflix

Une application web de films style mini Netflix construite avec React et Vite, utilisant l'API TMDB (The Movie Database).

## 🎯 Fonctionnalités

### Implémentées

- ✅ **Liste de films**: Affichage en grille responsive des films populaires (endpoint `discover/movie`)
- ✅ **Recherche en temps réel**: Recherche de films avec debounce 400ms (endpoint `search/movie`)
- ✅ **Page détail**: Affichage complet d'un film avec poster, backdrop, synopsis, note, durée, date et genres (endpoint `movie/{id}`)
- ✅ **Pagination**: Navigation entre les pages avec contexte de recherche conservé
- ✅ **Gestion des états**: Loading (skeleton cards), erreur avec retry, liste vide
- ✅ **Responsive design**: Adapté mobile et desktop
- ✅ **Scroll automatique**: Remontée en haut de la page après changement de page

### Bonus disponibles

- Pagination sur liste et recherche
- Gestion d'erreurs robuste (ID invalide, film introuvable, erreur API/réseau)
- Message de recherche contextualisé
- Design Netflix moderne (thème sombre)

## 🏗️ Architecture

```
TMDB-API/
├── src/
│   ├── components/
│   │   ├── Header.jsx              // Logo + barre de recherche
│   │   ├── SearchBar.jsx           // Input recherche
│   │   ├── MovieGrid.jsx           // Grille de films
│   │   ├── MovieCard.jsx           // Card film cliquable
│   │   ├── LoadingGrid.jsx         // Skeleton cards loading
│   │   ├── ErrorState.jsx          // État erreur avec retry
│   │   ├── EmptyState.jsx          // État liste vide
│   │   └── Pagination.jsx          // Navigation pagination
│   ├── pages/
│   │   ├── HomePage.jsx            // Liste + recherche
│   │   └── MovieDetailsPage.jsx    // Détail film
│   ├── services/
│   │   └── tmdbService.js          // Appels API TMDB
│   ├── routing/
│   │   └── AppRouter.jsx           // Configuration routing
│   ├── config/
│   │   └── env.js                  // Variables d'environnement
│   ├── App.jsx
│   ├── index.css                   // Styles globaux
│   └── main.jsx
├── .env.example                     // Exemple de configuration
├── .env.local                       // (À créer) Clés API locales
└── package.json
```

## 🚀 Installation et démarrage

### 1. Cloner/Initialiser le projet

```bash
cd TMDB-API
npm install
```

### 2. Configurer les variables d'environnement

Crée un fichier `.env.local` à la racine du projet:

```env
VITE_TMDB_API_KEY=ta_cle_api_tmdb
VITE_TMDB_ACCESS_TOKEN=ton_bearer_token_tmdb
```

**Tu dois avoir au minimum une des deux variables** (clé API ou Bearer token TMDB).

### 3. Lancer le serveur de développement

```bash
npm run dev
```

Puis ouvre http://localhost:5173 dans ton navigateur.

### 4. Builder pour la production

```bash
npm run build
```

## 🔑 Obtenir une clé API TMDB

1. Va sur https://www.themoviedb.org/
2. Crée un compte gratuit
3. Accède à **Paramètres > API**
4. Copie ta clé API (v3) ou ton Bearer Token (read access)
5. Colle-la dans `.env.local`

## 📡 Endpoints TMDB utilisés

| Endpoint              | Utilisation                  | Type       |
| --------------------- | ---------------------------- | ---------- |
| `GET /discover/movie` | Liste des films populaires   | Découverte |
| `GET /search/movie`   | Recherche de films par texte | Recherche  |
| `GET /movie/{id}`     | Détails complets d'un film   | Détail     |

Tous les appels incluent `language=fr-FR` pour les résultats en français.

## 🎨 Design

- **Thème**: Sombre (Netflix-like)
- **Couleurs**:
  - Fond principal: `#11161f`
  - Cards: `#202b3b`
  - Accent (rouge Netflix): `#e50914`
- **Grille responsive**: Auto-fill avec min 190px
- **Transitions**: 0.2s ease pour hover et animations

## 🧩 Composants clés

### SearchBar

Recherche en temps réel avec debounce 400ms. Change automatiquement la page vers 1 quand on tape une nouvelle recherche.

### MovieCard

Carte cliquable vers `/movie/{id}`. Affiche poster, titre, note et date. Hover avec elevation effect.

### Pagination

Contrôle de pagination avec:

- Bouton Précédent (désactivé sur page 1)
- Affichage "Page X sur Y"
- Bouton Suivant (désactivé sur dernière page)
- Scroll vers le haut automatique

### LoadingGrid

10 skeleton cards avec animation wave pendant le chargement.

### ErrorState

Affichage d'erreur avec message et bouton Réessayer si l'erreur est temporaire.

## 🔄 Flux de données

1. **Page d'accueil**: Charge `discover/movie` au montage
2. **Recherche**: Debounce 400ms → appel `search/movie` si query non vide, sinon `discover/movie`
3. **Pagination**: Appel avec le numéro de page, conserve le contexte de recherche
4. **Détail**: Charge `movie/{id}` au montage avec validation d'ID

## 🛡️ Gestion des erreurs

- **ID invalide**: Message "ID invalide" non-retryable
- **Film introuvable (404)**: Message "Film introuvable" non-retryable
- **Erreur réseau/API**: Message "Erreur API" avec bouton Réessayer
- **Credentials manquantes**: Message informatif sur .env.local

## 📱 Responsive

- **Desktop** (> 768px): Grille 3-5 colonnes, layout détail 2 colonnes
- **Mobile** (≤ 768px): Grille 1-2 colonnes, layout détail 1 colonne, padding réduit

## 🔧 Scripts disponibles

```bash
npm run dev        # Démarrer serveur dev (Vite HMR)
npm run build      # Builder pour production
npm run preview    # Prévisualiser le build
npm run lint       # Vérifier avec ESLint
```

## 🚧 Améliorations futures

- [ ] Favoris (stockage local)
- [ ] Filtrage par genres
- [ ] Filtrage par année
- [ ] Trier par popularité / note / date
- [ ] Détails supplémentaires (casting, recommendations)
- [ ] Filtres avancés avec URL params
- [ ] Mode sombre/clair toggle
- [ ] Animations page transitions

## 📦 Dépendances

- **React** ^19.2.4: Framework UI
- **React Router DOM** ^7.14.1: Routing et navigation
- **Vite** ^8.0.4: Build tool et dev server

## 📄 Licence

Ce projet est un exercice d'apprentissage. TMDB est un service gratuit fourni par The Movie Database.
