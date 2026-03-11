import { ErrorPageConfig, ErrorType } from '../models/error-page.model';

export const ERROR_CONFIGS: ErrorPageConfig[] = [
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

const FALLBACK_ERROR_TYPE: ErrorType = 'unknown';

const FALLBACK_CONFIG: ErrorPageConfig =
  ERROR_CONFIGS.find((c) => c.type === FALLBACK_ERROR_TYPE)!;

export function resolveErrorConfig(kind: ErrorType): ErrorPageConfig {
  const found = ERROR_CONFIGS.find((c) => c.type === kind);
  return found ?? FALLBACK_CONFIG;
}
