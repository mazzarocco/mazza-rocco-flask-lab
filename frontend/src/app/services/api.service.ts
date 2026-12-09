import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  CitiesResponse,
  Greeting,
  Profile
} from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  getProfile(): Observable<Profile> {
    return this.http.get<Profile>(`${this.baseUrl}/profilo`);
  }

  getGreeting(name: string): Observable<Greeting> {
    return this.http.get<Greeting>(
      `${this.baseUrl}/saluto/${encodeURIComponent(name)}`
    );
  }

  getCities(): Observable<CitiesResponse> {
    return this.http.get<CitiesResponse>(`${this.baseUrl}/dati`);
  }
}
