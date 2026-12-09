export interface Profile {
  nome: string;
  ruolo: string;
  descrizione: string;
}

export interface Greeting {
  nome: string;
  messaggio: string;
}

export interface City {
  citta: string;
  provincia: string;
  regione: string;
  abitanti: number;
}

export interface CitiesResponse {
  dati: City[];
  totale: number;
}

export interface ApiErrorResponse {
  errore: {
    codice: string;
    messaggio: string;
  };
}
