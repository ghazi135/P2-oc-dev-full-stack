import { Injectable } from '@angular/core';
import { Olympic } from '../models/olympic.model';
import { Participation } from '../models/participation.model';

@Injectable({ providedIn: 'root' })
export class StatisticsService {
  countCountries(entries: Olympic[]): number {
    return entries.length;
  }

  countEditions(entries: Olympic[]): number {
    const allParts = entries.flatMap((e) => e.participations);
    return new Set(allParts.map((p: Participation) => p.year)).size;
  }

  sumMedals(participations: Participation[]): number {
    return participations.reduce((sum, p) => sum + p.medalsCount, 0);
  }

  sumAthletes(participations: Participation[]): number {
    return participations.reduce((sum, p) => sum + p.athleteCount, 0);
  }
}
