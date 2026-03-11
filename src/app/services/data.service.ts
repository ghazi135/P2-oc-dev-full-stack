import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Olympic } from '../models/olympic.model';

@Injectable({ providedIn: 'root' })
export class DataService {
  private readonly apiEndpoint = './assets/mock/olympic.json';

  constructor(private readonly http: HttpClient) {}

  loadOlympicData(): Observable<Olympic[]> {
    return this.http.get<Olympic[]>(this.apiEndpoint);
  }
}
