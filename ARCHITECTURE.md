# Architecture – Front-end TéléSport / Jeux Olympiques

**Auteur : Ghazi Bouzazi**

Documentation technique du projet : structure, services, composants et flux de données.

---

## 1. Vue d’ensemble

- SPA Angular 18+ en **standalone**.
- Bootstrap via `bootstrapApplication` dans `main.ts` avec `provideRouter(routes)` et `provideHttpClient()`.
- Données centralisées dans **DataService**, calculs dans **StatisticsService**, navigation d’erreur dans **ErrorNavigationService**.
- Pages (Home, Country, NotFound) qui orchestrent des composants de présentation (charts, stat-card, header).

---

## 2. Arborescence `src/`

```
src/
├── main.ts
├── index.html
├── styles.scss
├── app/
│   ├── app.component.*
│   ├── app.routes.ts
│   ├── config/
│   │   └── error-page.config.ts
│   ├── models/
│   │   ├── olympic.model.ts
│   │   ├── participation.model.ts
│   │   └── error-page.model.ts
│   ├── services/
│   │   ├── data.service.ts
│   │   ├── statistics.service.ts
│   │   └── error-navigation.service.ts
│   ├── pages/
│   │   ├── home/
│   │   ├── country/
│   │   └── not-found/
│   └── components/
│       ├── header/
│       ├── stat-card/
│       ├── medals-pie-chart/
│       └── country-medals-line-chart/
├── assets/
│   └── mock/
│       └── olympic.json
└── environments/
```

---

## 3. Routes

| Route           | Composant      | Rôle                          |
|-----------------|----------------|-------------------------------|
| `''`            | HomeComponent  | Dashboard (pie chart, indicateurs) |
| `'country/:id'` | CountryComponent| Détail pays (line chart, stats)    |
| `'not-found'`   | NotFoundComponent | Page d’erreur (messages configurés) |
| `'**'`          | NotFoundComponent | Fallback (type d’erreur `bad-url`)  |

---

## 4. Services

### DataService

- **Rôle** : accès unique aux données JO.
- **Méthode** : `fetchOlympicEntries(): Observable<Olympic[]>` (lecture de `assets/mock/olympic.json`).
- `providedIn: 'root'` → une seule instance.

### StatisticsService

- **Rôle** : calculs métier (totaux, agrégations).
- **Méthodes** :
  - `computeCountryCount(entries: Olympic[]): number`
  - `computeEditionCount(entries: Olympic[]): number`
  - `computeMedalTotal(participations: Participation[]): number`
  - `computeAthleteTotal(participations: Participation[]): number`

### ErrorNavigationService

- **Rôle** : mémoriser le type d’erreur et rediriger vers `/not-found`.
- **Méthodes** : `goToErrorPage(kind: ErrorType)`, `getActiveErrorKind(): ErrorType`.

### Config erreurs (`error-page.config.ts`)

- Tableau **ERROR_CONFIGS** (type, titre, message par type d’erreur).
- Fonction **getConfigForError(kind: ErrorType): ErrorPageConfig**.

---

## 5. Pages

| Page    | Données / flux | Affichage |
|---------|----------------|-----------|
| **Home** | `DataService.fetchOlympicEntries()` → stats → indicateurs + tableaux pour le pie chart | Header (titre + stat-cards), `app-medals-pie-chart` |
| **Country** | `paramMap` → id → `DataService.fetchOlympicEntries()` → pays par id → participations → stats | Header (nom pays + stat-cards), `app-country-medals-line-chart`, bouton retour |
| **NotFound** | `ErrorNavigationService.getActiveErrorKind()` + `route.data['errorType']` → `getConfigForError()` | Titre + message + lien dashboard |

---

## 6. Composants de présentation

| Composant | Inputs | Rôle |
|-----------|--------|------|
| **HeaderComponent** | `title`, `indicators` | Titre + liste de stat-cards |
| **StatCardComponent** | `label`, `value` | Une carte indicateur (label + valeur) |
| **MedalsPieChartComponent** | `countries`, `medals`, `countryIds` | Pie Chart.js ; clic → navigation `/country/:id` |
| **CountryMedalsLineChartComponent** | `years`, `medals` | Line Chart.js (évolution médailles) |

---

## 7. Modèles

- **Olympic** : `id`, `country`, `participations: Participation[]`.
- **Participation** : `id`, `year`, `city`, `medalsCount`, `athleteCount`.
- **ErrorType** : `'invalid-id' | 'bad-url' | 'missing-data' | 'unknown'`.
- **ErrorPageConfig** : `type`, `title`, `message`.

---

## 8. Évolution vers une API

- Tous les accès données passent par **DataService**.
- Remplacer le JSON local par une API = adapter uniquement `fetchOlympicEntries()` (URL, options HTTP, auth si besoin).
- **StatisticsService** reste inchangé (reçoit des tableaux typés).
