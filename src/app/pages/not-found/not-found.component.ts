import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ErrorNavigationService } from 'src/app/services/error-navigation.service';
import { ErrorPageConfig, ErrorType } from 'src/app/models/error-page.model';
import { resolveErrorConfig } from 'src/app/config/error-page.config';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss',
})
export class NotFoundComponent implements OnInit {
  errorTitle = '';
  errorMessage = '';

  constructor(
    private readonly errorNav: ErrorNavigationService,
    private readonly route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    const fromService: ErrorType = this.errorNav.getStoredErrorKind();
    const fromRoute = this.route.snapshot.data?.['errorType'] as ErrorType | undefined;
    const kind: ErrorType = fromService === 'unknown' ? (fromRoute ?? 'unknown') : fromService;
    const cfg: ErrorPageConfig = resolveErrorConfig(kind);
    this.errorTitle = cfg.title;
    this.errorMessage = cfg.message;
  }
}
