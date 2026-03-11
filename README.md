# TéléSport – Dashboard Jeux Olympiques 🏅

**Auteur : Ghazi Bouzazi**

Application front-end Angular pour visualiser les performances des pays aux Jeux Olympiques (dashboard, détail par pays, gestion d’erreurs).

---

## Démarrage rapide

```bash
git clone https://github.com/ghazi135/P2-oc-dev-full-stack.git
cd P2-oc-dev-full-stack
npm install
ng serve
```

Ouvrir [http://localhost:4200](http://localhost:4200).

---

## Stack

| Techno        | Détail                                      |
|---------------|---------------------------------------------|
| Framework     | Angular 18+ (standalone)                    |
| Langage       | TypeScript                                 |
| Graphiques    | [Chart.js](https://www.chartjs.org/)       |
| Styles        | SCSS, CSS Grid, Flexbox                    |
| HTTP / routing| `HttpClient`, `provideRouter`               |

---

## Fonctionnalités

- **Dashboard** (`/`) : liste des pays, médailles par pays (pie chart), indicateurs (nombre de pays, nombre de JO). Clic sur un segment → page pays.
- **Détail pays** (`/country/:id`) : évolution des médailles (line chart), nombre d’entrées, total médailles, total athlètes. Bouton retour dashboard.
- **Erreurs** : URL invalide, identifiant inconnu ou données manquantes → page dédiée avec message adapté.

---

## Structure du projet

```
src/app/
├── config/          # Configuration (ex. messages d’erreur)
├── models/           # Interfaces (Olympic, Participation, ErrorType…)
├── services/         # DataService, StatisticsService, ErrorNavigationService
├── pages/            # home, country, not-found
└── components/       # header, stat-card, medals-pie-chart, country-medals-line-chart
```

Détails : [ARCHITECTURE.md](./ARCHITECTURE.md).

---

## Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** – Architecture technique, services, composants, arborescence.
- **[notes-architecture.md](./notes-architecture.md)** – Contexte, analyse du code et pistes d’amélioration.
