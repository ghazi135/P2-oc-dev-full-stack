import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ErrorType } from '../models/error-page.model';

@Injectable({ providedIn: 'root' })
export class ErrorNavigationService {
  private storedErrorKind: ErrorType = 'unknown';

  constructor(private readonly router: Router) {}

  navigateToError(kind: ErrorType): void {
    this.storedErrorKind = kind;
    this.router.navigate(['/not-found']);
  }

  getStoredErrorKind(): ErrorType {
    return this.storedErrorKind;
  }
}
