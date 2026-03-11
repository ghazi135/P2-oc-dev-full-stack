import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  Subscription,
  defaultIfEmpty,
  filter,
  map,
  switchMap,
  take,
} from 'rxjs';
import { Participation } from '../../models/participation.model';
import { DataService } from 'src/app/services/data.service';
import { StatisticsService } from 'src/app/services/statistics.service';
import { CountryMedalsLineChartComponent } from 'src/app/components/country-medals-line-chart/country-medals-line-chart.component';
import {
  HeaderComponent,
  HeaderIndicator,
} from 'src/app/components/header/header.component';
import { ErrorNavigationService } from 'src/app/services/error-navigation.service';

@Component({
  selector: 'app-country',
  standalone: true,
  imports: [
    CommonModule,
    CountryMedalsLineChartComponent,
    RouterLink,
    HeaderComponent,
  ],
  templateUrl: './country.component.html',
  styleUrl: './country.component.scss',
})
export class CountryComponent implements OnInit, OnDestroy {
  pageTitle = '';
  entriesCount = 0;
  medalsTotal = 0;
  athletesTotal = 0;
  years: number[] = [];
  medals: number[] = [];

  private readonly subBag = new Subscription();
  headerIndicators: HeaderIndicator[] = [];

  constructor(
    private readonly route: ActivatedRoute,
    private readonly errorNav: ErrorNavigationService,
    private readonly dataService: DataService,
    private readonly stats: StatisticsService,
  ) {}

  private setHeaderFromParticipations(parts: Participation[]): void {
    this.headerIndicators = [
      { label: 'Number of entries', value: parts.length },
      { label: 'Total number of medals', value: this.medalsTotal },
      { label: 'Total number of athletes', value: this.athletesTotal },
    ];
  }

  ngOnInit(): void {
    // Récupération de l’ID du pays depuis les paramètres de l’URL
    const sub = this.route.paramMap
      .pipe(
        // 1er jeu de paramètres
        take(1),

        // Convertir l'id param en nombre
        map((params) => Number(params.get('id'))),

        // Filtre les IDs valides (entier positif)
        filter((id) => Number.isFinite(id) && Number.isInteger(id) && id > 0),

        // Si aucun id valide n'est passé au filter : defaultIfEmpty émet null
        switchMap((id) =>
          this.dataService
            .loadOlympicData()
            .pipe(map((data) => data.find((o) => o.id === id) ?? null)),
        ),
        defaultIfEmpty(null),
      )
      .subscribe({
        next: (country) => {
          if (country == null) {
            const rawId = this.route.snapshot.paramMap.get('id');
            const numId = Number(rawId);
            if (!Number.isFinite(numId) || !Number.isInteger(numId)) {
              this.errorNav.navigateToError('bad-url');
            } else {
              this.errorNav.navigateToError('invalid-id');
            }
            return;
          }
          const parts = country.participations;
          this.years = parts.map((p) => p.year);
          this.medals = parts.map((p) => p.medalsCount);
          this.pageTitle = country.country;
          this.entriesCount = parts.length;
          this.medalsTotal = this.stats.sumMedals(parts);
          this.athletesTotal = this.stats.sumAthletes(parts);
          this.setHeaderFromParticipations(parts);
        },
        error: (_err: HttpErrorResponse) => {
          this.errorNav.navigateToError('missing-data');
        },
      });
    this.subBag.add(sub);
  }

  ngOnDestroy(): void {
    this.subBag.unsubscribe();
  }
}
