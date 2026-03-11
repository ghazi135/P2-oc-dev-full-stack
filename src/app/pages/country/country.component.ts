import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription, defaultIfEmpty, filter, map, switchMap, take } from 'rxjs';
import { Olympic } from '../../models/olympic.model';
import { Participation } from '../../models/participation.model';
import { HeaderIndicator } from '../../models/header.model';
import { DataService } from 'src/app/services/data.service';
import { StatisticsService } from 'src/app/services/statistics.service';
import { ErrorNavigationService } from 'src/app/services/error-navigation.service';
import { CountryMedalsLineChartComponent } from 'src/app/components/country-medals-line-chart/country-medals-line-chart.component';
import { HeaderComponent } from 'src/app/components/header/header.component';

@Component({
  selector: 'app-country',
  standalone: true,
  imports: [CommonModule, CountryMedalsLineChartComponent, RouterLink, HeaderComponent],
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

  headerIndicators: HeaderIndicator[] = [];

  private readonly subscription = new Subscription();

  constructor(
    private readonly route: ActivatedRoute,
    private readonly errorNav: ErrorNavigationService,
    private readonly dataService: DataService,
    private readonly statistics: StatisticsService,
  ) {}

  ngOnInit(): void {
    const sub = this.route.paramMap
      .pipe(
        take(1),
        map((params) => Number(params.get('id'))),
        filter((id) => this.isValidId(id)),
        switchMap((id) =>
          this.dataService
            .fetchOlympicEntries()
            .pipe(map((list) => list.find((o) => o.id === id) ?? null)),
        ),
        defaultIfEmpty(null),
      )
      .subscribe({
        next: (country) => this.handleCountryResult(country),
        error: () => this.errorNav.goToErrorPage('missing-data'),
      });
    this.subscription.add(sub);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  private isValidId(id: number): boolean {
    return Number.isFinite(id) && Number.isInteger(id) && id > 0;
  }

  private handleCountryResult(country: Olympic | null): void {
    if (country == null) {
      this.handleInvalidCountry();
      return;
    }
    this.applyCountryData(country);
  }

  private handleInvalidCountry(): void {
    const raw = this.route.snapshot.paramMap.get('id');
    const num = Number(raw);
    const kind = this.isValidId(num) ? 'invalid-id' : 'bad-url';
    this.errorNav.goToErrorPage(kind);
  }

  private applyCountryData(country: Olympic): void {
    const parts = country.participations;
    this.pageTitle = country.country;
    this.entriesCount = parts.length;
    this.medalsTotal = this.statistics.computeMedalTotal(parts);
    this.athletesTotal = this.statistics.computeAthleteTotal(parts);
    this.years = parts.map((p) => p.year);
    this.medals = parts.map((p) => p.medalsCount);
    this.buildHeaderIndicators(parts);
  }

  private buildHeaderIndicators(parts: Participation[]): void {
    this.headerIndicators = [
      { label: 'Number of entries', value: parts.length },
      { label: 'Total number of medals', value: this.medalsTotal },
      { label: 'Total number of athletes', value: this.athletesTotal },
    ];
  }
}
