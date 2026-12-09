# Frontend Angular

Applicazione Angular standalone per il laboratorio Flask. Usa `HttpClient` tramite `ApiService`, modelli TypeScript per le risposte e segnali per aggiornare la vista.

## Comandi

```bash
npm install
npm start
npm test -- --watch=false
npm run build
```

Il frontend si avvia su `http://localhost:4200`. Flask deve essere attivo su `http://localhost:5000`; cambia `apiUrl` in `src/environments/environment.ts` se il backend usa un altro indirizzo. Il filtro città/provincia/regione è calcolato localmente con `computed`.
