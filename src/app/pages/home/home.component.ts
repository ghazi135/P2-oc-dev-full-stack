import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { Olympic } from '../../models/olympic.model';
import { DataService } from 'src/app/services/data.service';
import { StatisticsService } from 'src/app/services/statistics.service';
import { MedalsPieChartComponent } from 'src/app/components/medals-pie-chart/medals-pie-chart.component';
import { HeaderComponent, HeaderIndicator } from 'src/app/components/header/header.component';
import { ErrorNavigationService } from 'src/app/services/error-navigation.service';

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

  private readonly subBag = new Subscription();

  constructor(
    private readonly dataService: DataService,
    private readonly stats: StatisticsService,
    private readonly errorNav: ErrorNavigationService,
  ) {}

  ngOnInit(): void {
    const dataSub = this.dataService.loadOlympicData().subscribe({
      next: (items: Olympic[]) => {
        if (!items?.length) {
          this.errorNav.navigateToError('missing-data');
          return;
        }
        this.editionsCount = this.stats.countEditions(items);
        this.countryNames = items.map((i) => i.country);
        this.countryIds = items.map((i) => i.id);
        this.countriesCount = this.stats.countCountries(items);
        this.medalsPerCountry = items.map((i) =>
          this.stats.sumMedals(i.participations),
        );
        this.refreshHeaderIndicators();
      },
      error: (_err: HttpErrorResponse) => {
        this.errorNav.navigateToError('missing-data');
      },
    });
    this.subBag.add(dataSub);
  }

  private refreshHeaderIndicators(): void {
    this.headerIndicators = [
      { label: 'Number of countries', value: this.countriesCount },
      { label: 'Number of JOs', value: this.editionsCount },
    ];
  }

  ngOnDestroy(): void {
    this.subBag.unsubscribe();
  }
}
