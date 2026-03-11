import { ErrorPageConfig, ErrorType } from '../models/error-page.model';

const CONFIGS: ErrorPageConfig[] = [
  {
    type: 'invalid-id',
    title: 'Oups… identifiant invalide',
    message:
      "L'identifiant du pays est invalide ou mal formé. Revenez au tableau de bord et sélectionnez un pays dans la liste.",
  },
  {
    type: 'bad-url',
    title: 'Oups… page introuvable',
    message:
      "L'adresse saisie ne correspond à aucune page. Vérifiez l'URL ou revenez au tableau de bord.",
  },
  {
    type: 'missing-data',
    title: 'Oups… données indisponibles',
    message:
      "Les données nécessaires pour afficher cette page sont indisponibles ou n'ont pas pu être chargées.",
  },
  {
    type: 'unknown',
    title: 'Oups… une erreur est survenue',
    message:
      "Une erreur inattendue s'est produite. Vous pouvez revenir au tableau de bord et réessayer.",
  },
];

const DEFAULT_KIND: ErrorType = 'unknown';

function getDefaultConfig(): ErrorPageConfig {
  return CONFIGS.find((c) => c.type === DEFAULT_KIND) ?? CONFIGS[CONFIGS.length - 1];
}

export function getConfigForError(kind: ErrorType): ErrorPageConfig {
  const config = CONFIGS.find((c) => c.type === kind);
  return config ?? getDefaultConfig();
}

export const ERROR_CONFIGS = CONFIGS;
