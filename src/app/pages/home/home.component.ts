import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { Olympic } from '../../models/olympic.model';
import { HeaderIndicator } from '../../models/header.model';
import { DataService } from 'src/app/services/data.service';
import { StatisticsService } from 'src/app/services/statistics.service';
import { ErrorNavigationService } from 'src/app/services/error-navigation.service';
import { MedalsPieChartComponent } from 'src/app/components/medals-pie-chart/medals-pie-chart.component';
import { HeaderComponent } from 'src/app/components/header/header.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MedalsPieChartComponent, HeaderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, OnDestroy {
  pageTitle = 'Medals per Country';
  headerIndicators: HeaderIndicator[] = [];

  countryNames: string[] = [];
  medalsPerCountry: number[] = [];
  countryIds: number[] = [];

  countriesCount = 0;
  editionsCount = 0;

  private readonly subscription = new Subscription();

  constructor(
    private readonly dataService: DataService,
    private readonly statistics: StatisticsService,
    private readonly errorNav: ErrorNavigationService,
  ) {}

  ngOnInit(): void {
    const sub = this.dataService.fetchOlympicEntries().subscribe({
      next: (entries: Olympic[]) => this.onDataReceived(entries),
      error: () => this.errorNav.goToErrorPage('missing-data'),
    });
    this.subscription.add(sub);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  private onDataReceived(entries: Olympic[]): void {
    if (!entries?.length) {
      this.errorNav.goToErrorPage('missing-data');
      return;
    }
    this.editionsCount = this.statistics.computeEditionCount(entries);
    this.countriesCount = this.statistics.computeCountryCount(entries);
    this.countryNames = entries.map((e) => e.country);
    this.countryIds = entries.map((e) => e.id);
    this.medalsPerCountry = entries.map((e) =>
      this.statistics.computeMedalTotal(e.participations),
    );
    this.syncHeaderIndicators();
  }

  private syncHeaderIndicators(): void {
    this.headerIndicators = [
      { label: 'Number of countries', value: this.countriesCount },
      { label: 'Number of JOs', value: this.editionsCount },
    ];
  }
}
