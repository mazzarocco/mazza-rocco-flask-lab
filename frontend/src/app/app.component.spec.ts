import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { beforeEach, describe, expect, it } from 'vitest';
import { City } from './models/api.models';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideHttpClient()]
    }).compileComponents();
  });

  it('filters cities by name, province, and region', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    const cities: City[] = [
      { citta: 'Roma', provincia: 'RM', regione: 'Lazio', abitanti: 1 },
      { citta: 'Milano', provincia: 'MI', regione: 'Lombardia', abitanti: 2 }
    ];
    app.cities.set(cities);

    app.filter.set('lazio');
    expect(app.filteredCities()).toEqual([cities[0]]);

    app.filter.set('MI');
    expect(app.filteredCities()).toEqual([cities[1]]);

    app.filter.set('inesistente');
    expect(app.filteredCities()).toEqual([]);
  });
});
