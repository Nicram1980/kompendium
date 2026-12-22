#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
serwer_wektorow.py — mały, stały serwer liczący WEKTOR ZAPYTANIA tym samym
modelem (sentence-transformers) co wektory wpisów w embeddingi.json.

PO CO: wektory wpisów liczy generuj_embeddingi.py (Python). Jeśli wektor zapytania
policzy przeglądarka (transformers.js/ONNX), lądują w LEKKO INNEJ przestrzeni i cosinus
zwraca bzdury (mnożenie macierzy → 0.41 zamiast ~0.8). Ten serwer liczy zapytanie
IDENTYCZNIE jak wpisy → cosinus jest wiarygodny.

URUCHOMIENIE (raz, w tle — robi to launcher START-Kompendium):
    pip install sentence-transformers        # już masz z ML#1
    python serwer_wektorow.py                 # ładuje model RAZ, potem szybkie zapytania

Model wczytuje się raz przy starcie (~kilka s), każde zapytanie to potem ~50-200 ms.
Serwer słucha na 127.0.0.1:8765. Endpointy:
    GET  /health        -> {"ok": true, "model": "...", "dim": 384}
    POST /wektor  {"q": "...", "model": "..."} -> {"vec": [...384...]}   (znormalizowany L2)
         "model" = model z data/embeddingi.js po stronie przeglądarki; gdy inny niż model serwera
         → 409 (strona liczy wtedy sama, właściwym modelem) — nie mieszamy wektorów dwóch modeli.
MODEL i przedrostek zapytania („query: ” dla e5) bierze z generuj_embeddingi.py (jedno źródło).

TEST BEZ MODELU:  EMBED_FAKE=1 python serwer_wektorow.py   (atrapa — sprawdza tylko HTTP/CORS/JSON)
"""
import os, sys, json, hashlib, math
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from generuj_embeddingi import MODEL_NAME, PRZEDROSTEK_ZAPYTANIA, DIM
HOST, PORT = "127.0.0.1", 8765

_model = None
_fake = os.environ.get("EMBED_FAKE") == "1"


def _fake_vec(q):
    h = hashlib.sha256(q.encode("utf-8")).digest()
    v = [((h[i % len(h)] * (i + 1)) % 251) / 251.0 - 0.5 for i in range(DIM)]
    n = math.sqrt(sum(x * x for x in v)) or 1.0
    return [round(x / n, 6) for x in v]


def encode(q):
    global _model
    if _fake:
        return _fake_vec(q)
    if _model is None:
        from sentence_transformers import SentenceTransformer
        print("Ładowanie modelu " + MODEL_NAME + " … (raz)")
        _model = SentenceTransformer(MODEL_NAME)
        print("Model gotowy.")
    wek = _model.encode([PRZEDROSTEK_ZAPYTANIA + q], normalize_embeddings=True)[0]
    return [round(float(x), 6) for x in wek]


class Handler(BaseHTTPRequestHandler):
    def _cors(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, GET, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")

    def _json(self, obj, code=200):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self._cors()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self._cors()
        self.end_headers()

    def do_GET(self):
        if self.path.startswith("/health"):
            self._json({"ok": True, "model": MODEL_NAME, "dim": DIM, "atrapa": _fake})
        else:
            self._json({"blad": "nieznany endpoint"}, 404)

    def do_POST(self):
        if not self.path.startswith("/wektor"):
            self._json({"blad": "nieznany endpoint"}, 404)
            return
        try:
            n = int(self.headers.get("Content-Length", 0))
            dane = json.loads(self.rfile.read(n) or b"{}")
            q = (dane.get("q") or "").strip()
            if not q:
                self._json({"blad": "puste zapytanie"}, 400)
                return
            if dane.get("model") and dane["model"] != MODEL_NAME:
                self._json({"blad": "inny model", "model": MODEL_NAME}, 409)
                return
            self._json({"vec": encode(q)})
        except Exception as e:
            self._json({"blad": str(e)}, 500)

    def log_message(self, *a):
        pass  # cisza w konsoli


def main():
    if _fake:
        print("[ATRAPA] fałszywe wektory — test HTTP/CORS, NIE do wyszukiwania.")
    srv = ThreadingHTTPServer((HOST, PORT), Handler)
    print(f"Serwer wektorów: http://{HOST}:{PORT}  (POST /wektor, GET /health)")
    if not _fake:
        encode("rozgrzewka")  # załaduj model od razu, nie przy 1. zapytaniu
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        srv.shutdown()


if __name__ == "__main__":
    main()
