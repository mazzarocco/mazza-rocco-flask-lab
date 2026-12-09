# Flask + Angular: primo backend collegato al frontend

Piccolo progetto full-stack didattico: un'API REST realizzata con Flask legge un CSV di città e un'app Angular ne mostra i dati, il profilo e un saluto personalizzabile.

## Struttura

- `backend/`: API Flask, dataset CSV e test automatici.
- `frontend/`: applicazione Angular standalone.
- `RISPOSTE.md`: risposte e riepilogo dei concetti affrontati.

## Avvio del backend

Richiede Python 3.10 o successivo.

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Il server parte su `http://127.0.0.1:5000`. Per consentire richieste da altri indirizzi, imposta `CORS_ORIGINS` con origini separate da virgola; per esempio `http://localhost:4200`.

## Avvio del frontend

Richiede Node.js 22.22.3 o successivo (ramo 22), oppure 24.15.0 o successivo (ramo 24). In un altro terminale:

```bash
cd frontend
npm install
npm start
```

Apri `http://localhost:4200`. L'URL dell'API è configurato in `frontend/src/environments/environment.ts`; durante lo sviluppo Flask consente l'origine Angular locale.

## API

| Metodo | Endpoint | Risposta |
| --- | --- | --- |
| `GET` | `/api/profilo` | Profilo dimostrativo in JSON |
| `GET` | `/api/saluto/<nome>` | Saluto JSON; nome obbligatorio e massimo 80 caratteri |
| `GET` | `/api/dati` | Città lette dal CSV, con conteggio |

Gli errori API hanno sempre la forma `{"errore":{"codice":"...","messaggio":"..."}}`. La lettura del CSV usa pandas; i test usano il client di test integrato di Flask.

## Verifiche

```bash
cd backend
python -m pytest
```

```bash
cd frontend
npm run build
```

Non committare ambienti virtuali, dipendenze installate, cache, file `.env` o segreti.
