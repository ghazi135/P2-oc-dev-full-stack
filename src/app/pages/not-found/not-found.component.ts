import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { getConfigForError } from 'src/app/config/error-page.config';
import { ErrorPageConfig, ErrorType } from 'src/app/models/error-page.model';
import { ErrorNavigationService } from 'src/app/services/error-navigation.service';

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
    const serviceKind: ErrorType = this.errorNav.getActiveErrorKind();
    const routeKind = this.route.snapshot.data?.['errorType'] as ErrorType | undefined;
    const effectiveKind: ErrorType =
      serviceKind !== 'unknown' ? serviceKind : (routeKind ?? 'unknown');
    const cfg: ErrorPageConfig = getConfigForError(effectiveKind);
    this.errorTitle = cfg.title;
    this.errorMessage = cfg.message;
  }
}
