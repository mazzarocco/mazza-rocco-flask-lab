# Risposte e concetti del laboratorio

## 1. Che cos'e Flask?

Flask e un microframework Python per applicazioni web. Fornisce gli strumenti essenziali per gestire richieste e risposte HTTP, lasciando al progetto la scelta delle componenti aggiuntive.

## 2. Che cos'e una route?

Una route associa un URL e uno o piu metodi HTTP a una funzione Python. In questo progetto, per esempio, `GET /api/profilo` restituisce il profilo e `GET /api/dati` restituisce le citta.

## 3. A cosa serve un decoratore di route?

Il decoratore `@app.get(...)` registra la funzione come gestore dell'endpoint indicato. I segmenti dinamici, come `<nome>` in `/api/saluto/<nome>`, vengono passati alla funzione come argomenti.

## 4. Come comunica il backend dati al frontend?

Il backend restituisce JSON, un formato testuale strutturato che JavaScript puo interpretare. Flask serializza i dizionari e le liste con `jsonify`; Angular li riceve tramite `HttpClient`.

## 5. Che ruolo ha il codice di stato HTTP?

Il codice indica l'esito della richiesta: `200` per una risposta corretta, `400` per un input non valido e `404` per una risorsa inesistente. Un errore del server usa `500` e mantiene la stessa struttura JSON degli altri errori API.

## 6. Perche validare i dati nel backend?

Il frontend puo essere aggirato o inviare richieste costruite a mano. Il backend deve quindi verificare gli input prima di elaborarli; qui il nome viene ripulito, rifiutato se vuoto e limitato a 80 caratteri.

## 7. Che cos'e CORS e perche serve?

CORS e una regola del browser che controlla le richieste tra origini diverse. Poiche Angular e Flask usano porte diverse in sviluppo, Flask abilita CORS solo per le origini configurate, invece di affidarsi a una policy aperta in ogni ambiente.

## 8. Come vengono caricati i dati dal CSV?

L'endpoint `/api/dati` apre il CSV con pandas, converte le righe in record e li restituisce in JSON insieme al numero totale. Il file si trova in `backend/data/citta.csv`.

## 9. Come Angular aggiorna la vista quando cambiano i dati?

Un servizio Angular incapsula le chiamate HTTP e usa interfacce TypeScript per descrivere le risposte. Il componente conserva i dati in segnali; un valore `computed` filtra le citta quando cambia il testo inserito, aggiornando automaticamente la tabella.

## Prova tu: personalizza il saluto e filtra le citta

La pagina permette di inserire un nome e inviare la richiesta a `/api/saluto/<nome>`. Il campo viene validato anche dal backend. La casella di ricerca filtra la tabella per citta, provincia o regione senza una nuova richiesta HTTP.

Per verificare le risposte backend, avvia Flask e visita `http://127.0.0.1:5000/api/profilo`, `http://127.0.0.1:5000/api/saluto/Ada` e `http://127.0.0.1:5000/api/dati`. La suite automatizzata si esegue con `python -m pytest` dalla cartella `backend`.
