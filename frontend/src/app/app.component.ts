import { DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { ApiService } from './services/api.service';
import {
  ApiErrorResponse,
  City,
  Greeting,
  Profile
} from './models/api.models';

@Component({
  selector: 'app-root',
  imports: [DecimalPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  private readonly api = inject(ApiService);

  readonly profile = signal<Profile | null>(null);
  readonly cities = signal<City[]>([]);
  readonly totalCities = signal(0);
  readonly filter = signal('');
  readonly name = signal('');
  readonly greeting = signal<Greeting | null>(null);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly greetingError = signal<string | null>(null);

  readonly filteredCities = computed(() => {
    const query = this.filter().trim().toLocaleLowerCase('it');
    if (!query) {
      return this.cities();
    }

    return this.cities().filter((city) =>
      [city.citta, city.provincia, city.regione]
        .some((value) => value.toLocaleLowerCase('it').includes(query))
    );
  });

  ngOnInit(): void {
    forkJoin({
      profile: this.api.getProfile(),
      cities: this.api.getCities()
    }).subscribe({
      next: ({ profile, cities }) => {
        this.profile.set(profile);
        this.cities.set(cities.dati);
        this.totalCities.set(cities.totale);
        this.loading.set(false);
      },
      error: (error: unknown) => {
        this.error.set(this.errorMessage(error));
        this.loading.set(false);
      }
    });
  }

  updateName(event: Event): void {
    this.name.set((event.target as HTMLInputElement).value);
    this.greetingError.set(null);
  }

  updateFilter(event: Event): void {
    this.filter.set((event.target as HTMLInputElement).value);
  }

  sayHello(): void {
    const name = this.name().trim();
    if (!name) {
      this.greetingError.set('Inserisci un nome per ricevere il saluto.');
      return;
    }

    this.greetingError.set(null);
    this.greeting.set(null);
    this.api.getGreeting(name).subscribe({
      next: (greeting) => this.greeting.set(greeting),
      error: (error: unknown) => this.greetingError.set(this.errorMessage(error))
    });
  }

  private errorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      const body: unknown = error.error;
      if (this.isApiError(body)) {
        return body.errore.messaggio;
      }
      if (error.status === 0) {
        return 'Impossibile raggiungere il backend. Verifica che Flask sia avviato.';
      }
    }
    return 'Si e verificato un errore durante il caricamento dei dati.';
  }

  private isApiError(value: unknown): value is ApiErrorResponse {
    if (typeof value !== 'object' || value === null || !('errore' in value)) {
      return false;
    }
    const detail = value.errore;
    return typeof detail === 'object'
      && detail !== null
      && 'messaggio' in detail
      && typeof detail.messaggio === 'string';
  }
}
