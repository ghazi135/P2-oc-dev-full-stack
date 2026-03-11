import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ErrorType } from '../models/error-page.model';

const NOT_FOUND_PATH = '/not-found';

@Injectable({ providedIn: 'root' })
export class ErrorNavigationService {
  private activeErrorKind: ErrorType = 'unknown';

  constructor(private readonly router: Router) {}

  goToErrorPage(kind: ErrorType): void {
    this.activeErrorKind = kind;
    this.router.navigate([NOT_FOUND_PATH]);
  }

  getActiveErrorKind(): ErrorType {
    return this.activeErrorKind;
  }
}
