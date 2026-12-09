import os
from pathlib import Path

import pandas as pd
from flask import Flask, jsonify
from flask_cors import CORS
from werkzeug.exceptions import HTTPException


def create_app(test_config=None):
    app = Flask(__name__)
    app.config.from_mapping(
        DATA_FILE=Path(__file__).parent / "data" / "citta.csv",
        CORS_ORIGINS=[
            origin.strip()
            for origin in os.environ.get(
                "CORS_ORIGINS", "http://localhost:4200"
            ).split(",")
            if origin.strip()
        ],
    )
    if test_config:
        app.config.update(test_config)

    CORS(app, resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}})

    @app.errorhandler(HTTPException)
    def handle_http_error(error):
        return jsonify(
            errore={"codice": error.name, "messaggio": error.description}
        ), error.code

    @app.errorhandler(Exception)
    def handle_unexpected_error(error):
        app.logger.exception("Errore imprevisto durante la richiesta API")
        return jsonify(
            errore={
                "codice": "Internal Server Error",
                "messaggio": "Si e verificato un errore interno.",
            }
        ), 500

    @app.get("/api/profilo")
    def profilo():
        return jsonify(
            nome="Studente Flask",
            ruolo="Sviluppatore",
            descrizione="Un primo backend Python collegato ad Angular.",
        )

    @app.get("/api/saluto/<nome>")
    def saluto(nome):
        nome = nome.strip()
        if not nome:
            return jsonify(
                errore={
                    "codice": "Bad Request",
                    "messaggio": "Il nome non puo essere vuoto.",
                }
            ), 400
        if len(nome) > 80:
            return jsonify(
                errore={
                    "codice": "Bad Request",
                    "messaggio": "Il nome non puo superare 80 caratteri.",
                }
            ), 400
        return jsonify(nome=nome, messaggio=f"Ciao, {nome}!")

    @app.get("/api/dati")
    def dati():
        citta = pd.read_csv(app.config["DATA_FILE"]).to_dict(orient="records")
        return jsonify(dati=citta, totale=len(citta))

    return app


app = create_app()


if __name__ == "__main__":
    app.run(debug=os.environ.get("FLASK_DEBUG") == "1")
