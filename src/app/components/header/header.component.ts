import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { HeaderIndicator } from '../../models/header.model';
import { StatCardComponent } from '../stat-card/stat-card.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, StatCardComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) indicators: HeaderIndicator[] = [];
}
