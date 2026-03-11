import {
  Component,
  Input,
  OnChanges,
  OnDestroy,
  SimpleChanges,
} from '@angular/core';
import { Router } from '@angular/router';
import Chart from 'chart.js/auto';

const PIE_CANVAS_ID = 'DashboardPieChart';

const PIE_COLORS = [
  '#0b868f',
  '#adc3de',
  '#7a3c53',
  '#8f6263',
  'orange',
  '#94819d',
];

@Component({
  selector: 'app-medals-pie-chart',
  standalone: true,
  imports: [],
  templateUrl: './medals-pie-chart.component.html',
  styleUrl: './medals-pie-chart.component.scss',
})
export class MedalsPieChartComponent implements OnChanges, OnDestroy {
  @Input() countries: string[] = [];
  @Input() medals: number[] = [];
  @Input() countryIds: number[] = [];

  private chart: Chart<'pie', number[], string> | null = null;

  constructor(private readonly router: Router) {}

  ngOnChanges(_changes: SimpleChanges): void {
    if (this.hasEnoughData()) {
      this.drawChart();
    }
  }

  ngOnDestroy(): void {
    this.destroyChart();
  }

  private hasEnoughData(): boolean {
    return this.countries.length > 0 && this.medals.length > 0;
  }

  private destroyChart(): void {
    if (this.chart) {
      this.chart.destroy();
      this.chart = null;
    }
  }

  private drawChart(): void {
    this.destroyChart();
    const config = this.buildChartConfig();
    this.chart = new Chart(PIE_CANVAS_ID, config as any);
  }

  private buildChartConfig(): object {
    return {
      type: 'pie',
      data: {
        labels: this.countries,
        datasets: [
          {
            label: 'Medals',
            data: this.medals,
            backgroundColor: PIE_COLORS,
            hoverOffset: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            align: 'center',
            labels: { boxWidth: 12, padding: 8 },
          },
        },
        onClick: (evt: { native: unknown }) => this.onChartClick(evt),
      },
    };
  }

  private onChartClick(evt: { native: unknown }): void {
    if (!evt.native || !this.chart) return;
    const elements = this.chart.getElementsAtEventForMode(
      evt.native as MouseEvent,
      'point',
      { intersect: true },
      true,
    );
    if (elements.length === 0) return;
    const index = elements[0].index;
    const id = this.countryIds[index];
    if (id != null) {
      this.router.navigate(['country', id]);
    }
  }
}
