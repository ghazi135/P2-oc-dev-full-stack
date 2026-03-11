import {
  Component,
  Input,
  OnChanges,
  OnDestroy,
  SimpleChanges,
} from '@angular/core';
import Chart from 'chart.js/auto';

const LINE_CANVAS_ID = 'countryChart';

const CHART_COLOR = '#0b868f';

@Component({
  selector: 'app-country-medals-line-chart',
  standalone: true,
  imports: [],
  templateUrl: './country-medals-line-chart.component.html',
  styleUrl: './country-medals-line-chart.component.scss',
})
export class CountryMedalsLineChartComponent implements OnChanges, OnDestroy {
  @Input() years: number[] = [];
  @Input() medals: number[] = [];

  private chart: Chart<'line', number[], number | string> | null = null;

  ngOnChanges(_changes: SimpleChanges): void {
    if (this.hasEnoughData()) {
      this.drawChart();
    }
  }

  ngOnDestroy(): void {
    this.destroyChart();
  }

  private hasEnoughData(): boolean {
    return this.years.length > 0 && this.medals.length > 0;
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
    this.chart = new Chart(LINE_CANVAS_ID, config as any);
  }

  private buildChartConfig(): object {
    return {
      type: 'line',
      data: {
        labels: this.years,
        datasets: [
          {
            label: 'Medals',
            data: this.medals,
            backgroundColor: CHART_COLOR,
            borderColor: CHART_COLOR,
            tension: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: this.buildScales(),
      },
    };
  }

  private buildScales(): object {
    return {
      x: { title: { display: true, text: 'Year' } },
      y: {
        title: { display: true, text: 'Medals' },
        beginAtZero: true,
      },
    };
  }
}
