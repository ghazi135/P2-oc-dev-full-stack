import { Component, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { Router } from '@angular/router';
import Chart from 'chart.js/auto';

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

  chartInstance!: Chart<'pie', number[], string>;

  constructor(private readonly router: Router) {}

  ngOnChanges(_changes: SimpleChanges): void {
    if (this.countries.length && this.medals.length) {
      this.renderChart();
    }
  }

  ngOnDestroy(): void {
    if (this.chartInstance) {
      this.chartInstance.destroy();
    }
  }

  private renderChart(): void {
    if (this.chartInstance) {
      this.chartInstance.destroy();
    }
    const chart = new Chart('DashboardPieChart', {
      type: 'pie',
      data: {
        labels: this.countries,
        datasets: [
          {
            label: 'Medals',
            data: this.medals,
            backgroundColor: [
              '#0b868f',
              '#adc3de',
              '#7a3c53',
              '#8f6263',
              'orange',
              '#94819d',
            ],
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
        onClick: (e) => {
          if (e.native) {
            const hit = chart.getElementsAtEventForMode(
              e.native,
              'point',
              { intersect: true },
              true,
            );
            if (hit.length) {
              const idx = hit[0].index;
              const id = this.countryIds[idx];
              if (id != null) {
                this.router.navigate(['country', id]);
              }
            }
          }
        },
      },
    });
    this.chartInstance = chart;
  }
}
