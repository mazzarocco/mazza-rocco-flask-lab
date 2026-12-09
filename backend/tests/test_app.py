from app import create_app


def client_for(data_file=None):
    config = {"TESTING": True}
    if data_file is not None:
        config["DATA_FILE"] = data_file
    return create_app(config).test_client()


def test_profilo_restituisce_json():
    response = client_for().get("/api/profilo")

    assert response.status_code == 200
    assert response.json["nome"] == "Studente Flask"


def test_saluto_rimuove_spazi_e_convalida_nome():
    client = client_for()

    response = client.get("/api/saluto/%20Ada%20")
    assert response.status_code == 200
    assert response.json == {"nome": "Ada", "messaggio": "Ciao, Ada!"}

    response = client.get("/api/saluto/%20%20")
    assert response.status_code == 400
    assert response.json["errore"]["codice"] == "Bad Request"


def test_saluto_rifiuta_nome_troppo_lungo():
    response = client_for().get(f"/api/saluto/{'a' * 81}")

    assert response.status_code == 400
    assert "80 caratteri" in response.json["errore"]["messaggio"]


def test_dati_restituisce_record_csv():
    response = client_for().get("/api/dati")

    assert response.status_code == 200
    assert response.json["totale"] == len(response.json["dati"]) == 10
    assert response.json["dati"][0]["citta"] == "Roma"


def test_endpoint_sconosciuto_restituisce_errore_json():
    response = client_for().get("/api/inesistente")

    assert response.status_code == 404
    assert response.json["errore"]["codice"] == "Not Found"


def test_cors_consente_solo_origine_configurata():
    client = client_for()

    allowed = client.get(
        "/api/profilo", headers={"Origin": "http://localhost:4200"}
    )
    blocked = client.get(
        "/api/profilo", headers={"Origin": "https://example.com"}
    )

    assert allowed.headers["Access-Control-Allow-Origin"] == "http://localhost:4200"
    assert "Access-Control-Allow-Origin" not in blocked.headers


def test_errore_lettura_csv_restituisce_500_json(tmp_path):
    client = client_for(tmp_path / "assente.csv")

    response = client.get("/api/dati")

    assert response.status_code == 500
    assert response.json["errore"]["codice"] == "Internal Server Error"
