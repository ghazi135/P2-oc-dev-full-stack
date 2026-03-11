import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Olympic } from '../models/olympic.model';

const OLYMPIC_DATA_PATH = './assets/mock/olympic.json';

@Injectable({ providedIn: 'root' })
export class DataService {
  constructor(private readonly http: HttpClient) {}

  fetchOlympicEntries(): Observable<Olympic[]> {
    return this.http.get<Olympic[]>(OLYMPIC_DATA_PATH);
  }
}
