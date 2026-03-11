# Notes d’architecture – TéléSport / Jeux Olympiques

**Auteur : Ghazi Bouzazi**

Contexte, analyse du code et pistes d’amélioration (cahier des charges, bonnes pratiques, évolution).

---

## 1. Contexte et environnement

- **Installation** : `npm install` → environ 941 packages.
- **Dépendances** : warnings sur packages dépréciés (rimraf, glob, inflight, critters) issus du CLI Angular.
- **Sécurité** : `npm audit` signale des vulnérabilités (low/moderate/high) ; à traiter en contexte réel, sans bloquer le développement actuel.

---

## 2. Conformité au cahier des charges

### Page d’accueil

- Indicateurs « Number of countries » et « Number of JOs » : ordre et présentation à valider.
- Légende et couleurs du pie chart : conformité visuelle à vérifier.
- Données : présence de « United Kingdom » et cohérence des pays.
- Tooltip au survol : conformité à la maquette.
- Typo : font-family (sans-serif) et responsive à aligner avec le cahier des charges.

### Page détail pays

- Typo : font-family (sans-serif).
- Libellés : « Total Number of medals » / « Total Number of athletes » (casse à harmoniser).
- Nombre de participations affichées : suffisance des données.
- Mise en page responsive à valider.

---

## 3. Choix d’architecture

### Services

- **Avant** : pas de services dédiés ; logique dans les composants.
- **Choix** : DataService (données), StatisticsService (calculs), ErrorNavigationService (navigation d’erreur).
- **Bénéfice** : réutilisabilité, testabilité, préparation à une API.

### Typage et modèles

- **Avant** : usage de `any`, pas de modèles métier.
- **Choix** : dossier `models/` avec interfaces (Olympic, Participation, ErrorType, ErrorPageConfig).
- **Bénéfice** : typage strict, moins de bugs, refactoring plus sûr.

### Modularisation

- **Choix** : composants standalone (Angular 18), pas de NgModules par feature.
- **Structure** : `pages/` (écrans), `components/` (présentation), `services/`, `config/`, `models/`.

### Source des données

- **Actuel** : `assets/mock/olympic.json`.
- **Évolution** : accès encapsulé dans DataService pour un remplacement futur par une API REST.

---

## 4. Analyse du code

### NgModules vs standalone

- Projet migré en **standalone** : `main.ts` avec `bootstrapApplication`, plus de `AppModule` ni de routing module dédié.

### Données et HTTP

- **Avant** : `HttpClient.get` et logique de filtrage/agrégation dans les composants.
- **Actuel** : DataService pour le chargement, StatisticsService pour les calculs ; composants limités à l’orchestration et à l’affichage.

### Observables

- **Actuel** : `subscribe` dans les composants, avec opérateurs (`map`, `filter`, `switchMap`, `defaultIfEmpty`) dans le flux (ex. CountryComponent).
- **Piste** : utiliser l’`async` pipe dans les templates lorsque c’est pertinent pour limiter les subscriptions manuelles.

### Composants et Chart.js

- **Actuel** : composants dédiés `MedalsPieChartComponent` et `CountryMedalsLineChartComponent` avec données en `@Input`, Chart.js encapsulé, navigation au clic gérée dans le pie chart.
- **Bénéfice** : séparation claire, réutilisation possible des graphiques.

### Tests et debug

- **Pistes** : supprimer les `console.log` de debug ; aligner les noms et scénarios des tests (ex. DetailComponent → CountryComponent) avec le code actuel.

### Styles et responsive

- **Actuel** : grille CSS (4/8/12 colonnes selon breakpoints), composants avec SCSS dédié.
- **Pistes** : design system cohérent, classes sémantiques (ex. `.stats-container`, `.stats-card`), vérification responsive sur tous les écrans.

---

## 5. Arborescence cible (référence)

```
src/
├── main.ts
├── app/
│   ├── app.component.*
│   ├── app.routes.ts
│   ├── config/
│   ├── models/
│   ├── services/
│   ├── pages/          (home, country, not-found)
│   └── components/     (header, stat-card, medals-pie-chart, country-medals-line-chart)
├── assets/mock/
└── environments/
```

Voir [ARCHITECTURE.md](./ARCHITECTURE.md) pour le détail des fichiers et responsabilités.
