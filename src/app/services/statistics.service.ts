import { Injectable } from '@angular/core';
import { Olympic } from '../models/olympic.model';
import { Participation } from '../models/participation.model';

@Injectable({ providedIn: 'root' })
export class StatisticsService {
  computeCountryCount(entries: Olympic[]): number {
    return entries.length;
  }

  computeEditionCount(entries: Olympic[]): number {
    const participations = entries.flatMap((entry) => entry.participations);
    const years = participations.map((p: Participation) => p.year);
    return new Set(years).size;
  }

  computeMedalTotal(participations: Participation[]): number {
    return participations.reduce((total, p) => total + p.medalsCount, 0);
  }

  computeAthleteTotal(participations: Participation[]): number {
    return participations.reduce((total, p) => total + p.athleteCount, 0);
  }
}
