#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
START Kompendium — JEDNO okno zamiast czterech (1.10).

Sprawdza, co jest na tym komputerze, i uruchamia tylko to, co się da:
  • serwer stron (zawsze — sam Python),                    http://localhost:8000
  • serwer wektorów (gdy jest sentence-transformers)        → dokładna szukajka semantyczna
  • aktualizacja wektorów nowych wpisów (j.w., w tle)
  • bridge do Claude Code (gdy jest Node.js i polecenie claude) → Generuj zadanie / Pomóż z kodem / Auto-autor
Wszystko działa w tle; wyjście trafia do plików w folderze logi/. Zamknięcie tego okna (albo Ctrl+C)
zatrzymuje wszystkie usługi.
"""
import os, re, sys, shutil, subprocess, threading, time, webbrowser, importlib.util, http.server, socketserver, functools

try:
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
except Exception:
    pass
FOLDER = os.path.dirname(os.path.abspath(__file__))
os.chdir(FOLDER)
LOGI = os.path.join(FOLDER, "logi")
os.makedirs(LOGI, exist_ok=True)
PY = sys.executable
procesy = []


def bridge_stary():
    """True, gdy na porcie 4319 działa STARA wersja bridge (inny plik bridge.js niż teraz) — wtedy ją zamykamy."""
    import json, hashlib, urllib.request
    try:
        with urllib.request.urlopen("http://127.0.0.1:4319/health", timeout=2) as r:
            h = json.loads(r.read().decode("utf-8"))
    except Exception:
        return None
    teraz = hashlib.sha1(open(os.path.join(FOLDER, "bridge", "bridge.js"), "rb").read()).hexdigest()[:12]
    return h if h.get("wersja") != teraz else None


def zamknij_bridge(h):
    pid = h.get("pid")
    if not pid:   # stara wersja nie podaje numeru procesu — szukamy po porcie
        try:
            if os.name == "nt":
                out = subprocess.run(["netstat", "-ano", "-p", "tcp"], capture_output=True, text=True).stdout
                for l in out.splitlines():
                    k = l.split()
                    if len(k) >= 5 and k[1].endswith(":4319") and k[3].upper() in ("LISTENING", "NASŁUCHIWANIE"):
                        pid = int(k[-1]); break
            else:
                out = subprocess.run(["lsof", "-ti", "tcp:4319", "-sTCP:LISTEN"], capture_output=True, text=True).stdout.split()
                pid = int(out[0]) if out else None
        except Exception:
            pid = None
    if not pid:
        return False
    try:
        if os.name == "nt":
            subprocess.run(["taskkill", "/PID", str(pid), "/F"], capture_output=True)
        else:
            os.kill(int(pid), 15)
    except Exception:
        return False
    for _ in range(20):
        if not port_zajety(4319):
            return True
        time.sleep(0.2)
    return False


def port_zajety(port):
    import socket
    with socket.socket() as s:
        s.settimeout(0.3)
        return s.connect_ex(("127.0.0.1", port)) == 0


def zatrzymaj_wszystko(*_):
    for p in procesy:
        try:
            p.terminate()
        except Exception:
            pass
    return False


if os.name == "nt":
    # Zamknięcie okna krzyżykiem (CTRL_CLOSE_EVENT) też zatrzymuje usługi w tle.
    import ctypes
    _HANDLER = ctypes.WINFUNCTYPE(ctypes.c_bool, ctypes.c_uint)(lambda typ: (zatrzymaj_wszystko(), False)[1])
    ctypes.windll.kernel32.SetConsoleCtrlHandler(_HANDLER, True)


def log(nazwa):
    return open(os.path.join(LOGI, nazwa + ".log"), "w", encoding="utf-8", errors="replace")


def tlo(nazwa, polecenie):
    """Uruchamia proces w tle (bez nowego okna), wyjście do logi/<nazwa>.log."""
    flagi = subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0
    p = subprocess.Popen(polecenie, stdout=log(nazwa), stderr=subprocess.STDOUT, cwd=FOLDER, creationflags=flagi)
    procesy.append(p)
    return p


# ── „▶ Uruchom u mnie” — kod Keras / PyTorch liczony przez Pythona NA TYM komputerze (3K) ──────────────
# Tylko 127.0.0.1, tylko z tej strony (nagłówek X-Kompendium + Host/Origin = localhost), jeden kod naraz.
URUCHOM_FOLDER = os.path.join(LOGI, "uruchom-u-mnie")      # tu lądują pliki, które zapisze przykład (model.keras itp.)
URUCHOM_LIMIT_S = 300
_uruchom = {"proc": None, "lock": threading.Lock()}   # + "zatrzymane" po kliknięciu ■
_DOZWOLONE_HOSTY = {"localhost:8000", "127.0.0.1:8000"}

_OPAKOWANIE = r'''
import sys, os, runpy, base64, io, json
os.environ.setdefault("MPLBACKEND", "Agg")
try:
    if os.path.exists("_zgodnosc.py"):   # 20.12: nowa składnia sklearn (LogisticRegression alpha, TSNE max_iter) w starszym sklearn
        try:
            exec(open("_zgodnosc.py", encoding="utf-8").read(), {"__name__": "_zgodnosc"})
        except Exception:
            pass
    runpy.run_path(sys.argv[1], run_name="__main__")
finally:
    if "matplotlib.pyplot" in sys.modules:
        import matplotlib.pyplot as plt
        obrazy = []
        for nr in plt.get_fignums()[:6]:
            b = io.BytesIO(); plt.figure(nr).savefig(b, format="png", dpi=90, bbox_inches="tight")
            obrazy.append(base64.b64encode(b.getvalue()).decode())
        with open("_rysunki.json", "w") as f:
            json.dump(obrazy, f)
'''


def _wersje_bibliotek():
    from importlib import metadata
    import importlib
    importlib.invalidate_caches()   # 17.12: paczka doinstalowana przez ⬇ Zainstaluj — bez tego serwer jej nie widział
    w = {"python": sys.version.split()[0]}
    # TensorFlow bywa zainstalowany pod inną nazwą pakietu (tensorflow-cpu, tensorflow-intel, tensorflow-macos)
    for nazwa, pakiety in (("keras", ["keras"]), ("tensorflow", ["tensorflow", "tensorflow-cpu", "tensorflow-intel", "tensorflow-macos"]),
                           ("torch", ["torch"]), ("torchvision", ["torchvision"]), ("ultralytics", ["ultralytics"]), ("skimage", ["scikit-image"]), ("jax", ["jax"]),   # 17.12: torchvision, YOLO / SAM
                           ("xgboost", ["xgboost"]), ("lightgbm", ["lightgbm"]), ("catboost", ["catboost"]),
                           ("gensim", ["gensim"]), ("transformers", ["transformers"]), ("datasets", ["datasets"]), ("accelerate", ["accelerate"]), ("umap", ["umap-learn"]), ("prophet", ["prophet"]), ("mlflow", ["mlflow", "mlflow-skinny"]), ("gymnasium", ["gymnasium"]), ("stable_baselines3", ["stable-baselines3"]), ("sklearn", ["scikit-learn"])):   # 15.12: NLP; 16.12: UMAP, Prophet, MLflow
        w[nazwa] = None
        for pak in pakiety:
            try:
                w[nazwa] = metadata.version(pak)
                break
            except Exception:
                pass
    try:   # Keras 3 czyta backend z KERAS_BACKEND albo z ~/.keras/keras.json
        import json
        z_pliku = json.load(open(os.path.join(os.path.expanduser("~"), ".keras", "keras.json"))).get("backend")
    except Exception:
        z_pliku = None
    w["backend"] = os.environ.get("KERAS_BACKEND") or z_pliku or ("tensorflow" if w["tensorflow"] else ("jax" if w["jax"] else ("torch" if w["torch"] else None)))
    return w


def _czysc_wyjscie(t):
    """Pasek postępu Keras (\\r, \\b) → tylko ostatni stan każdej linii.
    Windows kończy linie \\r\\n — najpierw zamiana na \\n, inaczej każda linia wyglądała na „nadpisaną” i znikała
    (błąd z 12.11: „przykład nic nie wypisał” mimo print)."""
    import re
    t = t.replace("\r\n", "\n")
    t = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]", "", t)   # 17.12: kody ANSI (ultralytics: „\x1b[K” przed „Downloading”)
    t = re.sub(r".\x08", "", t)
    linie = [l.split("\r")[-1] for l in t.split("\n")]
    # 17.12: pasek pobierania (tqdm, np. wagi torch) bywa wypisany linijka pod linijką (0%, 5%, …) — zostaje tylko ostatnia
    pasek = re.compile(r"^\s*\d{1,3}%\|")
    return "\n".join(l for n, l in enumerate(linie) if not (pasek.match(l) and n + 1 < len(linie) and pasek.match(linie[n + 1])))


def _zgodnosc_sklearn():
    """Ten sam dopisek zgodności co w przeglądarce (SKLEARN_ZGODNOSC_PY w js/python-runtime.js) — jedno źródło."""
    import json
    try:
        js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "js", "python-runtime.js"), encoding="utf-8").read()
        m = re.search(r'const SKLEARN_ZGODNOSC_PY = ("(?:[^"\\]|\\.)*");', js)
        return json.loads(m.group(1)) if m else ""
    except Exception:
        return ""


def uruchom_kod(kod):
    import json
    _uruchom.pop("zatrzymane", None)
    os.makedirs(URUCHOM_FOLDER, exist_ok=True)
    rys = os.path.join(URUCHOM_FOLDER, "_rysunki.json")
    if os.path.exists(rys):
        os.remove(rys)
    plik = os.path.join(URUCHOM_FOLDER, "_przyklad.py")
    with open(plik, "w", encoding="utf-8") as f:
        f.write(kod)
    zg = os.path.join(URUCHOM_FOLDER, "_zgodnosc.py")
    zg_kod = _zgodnosc_sklearn() if re.search(r"LogisticRegression|TSNE", kod) else ""
    if zg_kod:
        with open(zg, "w", encoding="utf-8") as f:
            f.write(zg_kod)
    elif os.path.exists(zg):
        os.remove(zg)
    opak = os.path.join(URUCHOM_FOLDER, "_opakowanie.py")
    with open(opak, "w", encoding="utf-8") as f:
        f.write(_OPAKOWANIE)
    env = dict(os.environ, PYTHONIOENCODING="utf-8", PYTHONUNBUFFERED="1", MPLBACKEND="Agg", TF_CPP_MIN_LOG_LEVEL="2")
    flagi = subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0
    t0 = time.time()
    p = subprocess.Popen([PY, "-u", opak, plik], cwd=URUCHOM_FOLDER, env=env, stdout=subprocess.PIPE,
                         stderr=subprocess.PIPE, creationflags=flagi)
    _uruchom["proc"] = p
    przerwane = None
    try:
        out, err = p.communicate(timeout=URUCHOM_LIMIT_S)
    except subprocess.TimeoutExpired:
        p.kill(); out, err = p.communicate(); przerwane = f"Przerwane po {URUCHOM_LIMIT_S} s (limit czasu)."
    finally:
        _uruchom["proc"] = None
    if _uruchom.pop("zatrzymane", False):
        przerwane = przerwane or "Zatrzymane przyciskiem ■."
    obrazy = []
    if os.path.exists(rys):
        try:
            obrazy = json.load(open(rys))
        except Exception:
            pass
    # 17.12: najpierw \r / ANSI → ostatni stan paska (pobieranie wag torch / tqdm); splitlines() tnie też po \r i każdy % był osobną linijką
    err = _czysc_wyjscie(err.decode("utf-8", "replace"))
    # ostrzeżenia bibliotek (TensorFlow / oneDNN / CUDA) nie są błędem — chowamy je, gdy kod przeszedł
    if p.returncode == 0:
        zostaje, pomin = [], False
        for l in err.splitlines():
            if pomin and l.startswith((" ", "\t")):
                continue                       # linia kodu pod ostrzeżeniem
            pomin = any(s in l for s in ("Warning:", "oneDNN", "cuda", "CUDA", "TF_ENABLE", "tensorflow/core", "absl::",
                                         "WARNING: All log messages", "rebuild TensorFlow", "cpu_feature_guard",
                                         "I0000", "W0000", "E0000"))
            if not pomin and l.strip():
                zostaje.append(l)
        err = "\n".join(zostaje)
    return {"wyjscie": _czysc_wyjscie(out.decode("utf-8", "replace")), "bledy": err,
            "kod_wyjscia": p.returncode, "czas": round(time.time() - t0, 1), "obrazy": obrazy, "przerwane": przerwane}


# ── „Zainstaluj” (3K czat 3): pip w TYM Pythonie, który uruchamia START — tylko zestawy z listy, nic innego ──
INSTALUJ = {
    "keras": ["tensorflow", "keras"],                           # TensorFlow 2.16+ ma w sobie Keras 3
    # Windows / Mac: zwykły PyPI (tam torch i tak jest na procesor); Linux: PyPI ma wersję z CUDA (~2 GB) → indeks „cpu”
    # 17.12: + torchvision (gotowe modele: resnet18, Faster R-CNN…) — osobna paczka, wersja dobrana do torch
    # scikit-image: zdjęcia do przykładów (data.coffee, data.chelsea); Linux: torch z indeksu „cpu”, reszta z PyPI
    "torch": ["torch", "torchvision", "scikit-image"] + (["--index-url", "https://download.pytorch.org/whl/cpu", "--extra-index-url", "https://pypi.org/simple"] if sys.platform.startswith("linux") else []),
    # 17.12: YOLO / SAM; scikit-image daje zdjęcie z przykładów (data.coffee); torch dociąga ultralytics sam
    "ultralytics": ["ultralytics", "scikit-image"] + (["--extra-index-url", "https://download.pytorch.org/whl/cpu"] if sys.platform.startswith("linux") else []),
    "boosting": ["xgboost", "lightgbm", "catboost"],           # 29.11: boosting spoza sklearn (hasła XGB / LGBM / CatBoost)
    # 15.12: tekst (Word2Vec, BERT); transformers liczy na PyTorch. 16.12: gensim nie ma paczek dla Pythona 3.14+ — tam bez niego (Word2Vec / GloVe → Colab)
    "nlp": (["gensim"] if sys.version_info < (3, 14) else []) + ["transformers", "datasets", "accelerate"],
    "umap": ["umap-learn"],                                    # 16.12: UMAP (redukcja wymiarów; ciągnie numba)
    "prophet": ["prophet"],                                    # 16.12: Prophet (szeregi czasowe; ma w sobie gotowy Stan)
    "mlflow": ["mlflow"],                                      # 16.12: MLflow (śledzenie eksperymentów; zapis do mlflow.db obok kodu)
    "gymnasium": ["gymnasium"],                                # 18.12: RL — środowiska (FrozenLake, CartPole)
    # 18.12: RL — gotowe algorytmy (DQN, PPO); liczy na PyTorch (Linux: wersja na procesor, jak w zestawie „torch”)
    "sb3": ["stable-baselines3", "gymnasium"] + (["--extra-index-url", "https://download.pytorch.org/whl/cpu"] if sys.platform.startswith("linux") else []),
}
INSTALUJ_OPIS = {"keras": "Keras + TensorFlow (ok. 600 MB)", "torch": "PyTorch + torchvision + scikit-image, wersja na procesor (ok. 240 MB)", "boosting": "XGBoost + LightGBM + CatBoost (ok. 250 MB)", "nlp": ("gensim + " if sys.version_info < (3, 14) else "") + "Transformers + datasets + accelerate (ok. 160 MB; BERT potrzebuje też PyTorch" + ("" if sys.version_info < (3, 14) else "; gensim pominięty — nie ma paczek dla Pythona 3.14, Word2Vec / GloVe liczy Colab") + ")", "umap": "umap-learn (ok. 60 MB, z numba)", "prophet": "Prophet (ok. 50 MB)", "mlflow": "MLflow (ok. 250 MB z zależnościami)", "ultralytics": "Ultralytics (YOLO, SAM) + scikit-image (ok. 60 MB; bez PyTorch dociąga go — wtedy ok. 250 MB)", "gymnasium": "Gymnasium (ok. 5 MB)", "sb3": "Stable-Baselines3 + Gymnasium (ok. 10 MB; bez PyTorch dociąga go — wtedy ok. 250 MB)"}
_instalacja = {"co": None, "trwa": False, "ok": None, "linie": [], "czas": 0, "t0": 0}


def _instaluj(co):
    t0 = time.time()
    _instalacja.update(co=co, trwa=True, ok=None, linie=["Start: pip install " + " ".join(INSTALUJ[co])], czas=0, t0=t0)
    flagi = subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0
    try:
        with open(os.path.join(LOGI, "instalacja-" + co + ".log"), "w", encoding="utf-8") as logf:
            p = subprocess.Popen([PY, "-m", "pip", "install", "--upgrade", "--disable-pip-version-check"] + INSTALUJ[co],
                                 stdout=subprocess.PIPE, stderr=subprocess.STDOUT, creationflags=flagi,
                                 env=dict(os.environ, PYTHONIOENCODING="utf-8"))
            for l in iter(p.stdout.readline, b""):
                s = l.decode("utf-8", "replace").rstrip()
                logf.write(s + "\n")
                if s.strip():
                    _instalacja["linie"] = (_instalacja["linie"] + [s])[-12:]
            p.wait()
        _instalacja["ok"] = p.returncode == 0
    except Exception as e:
        _instalacja["linie"].append("Błąd: " + str(e)); _instalacja["ok"] = False
    _instalacja.update(trwa=False, czas=round(time.time() - t0))


class CichyHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def _json(self, kod, dane):
        import json
        b = json.dumps(dane, ensure_ascii=False).encode("utf-8")
        self.send_response(kod)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def _zaufane(self):
        if self.headers.get("X-Kompendium") != "1" or self.headers.get("Host") not in _DOZWOLONE_HOSTY:
            return False
        o = self.headers.get("Origin")
        return o is None or o.split("//", 1)[-1] in _DOZWOLONE_HOSTY

    def do_GET(self):
        if self.path.split("?")[0] == "/lokalny-python/stan":
            if not self._zaufane():
                return self._json(403, {"blad": "tylko ze strony kompendium"})
            return self._json(200, dict(_wersje_bibliotek(), python_polecenie='"' + PY + '"' if " " in PY else PY,
                                            instalacja=dict(_instalacja, opis=INSTALUJ_OPIS, czas=round(time.time() - _instalacja["t0"]) if _instalacja["trwa"] else _instalacja["czas"])))
        return super().do_GET()

    def do_POST(self):
        import json
        sciezka = self.path.split("?")[0]
        if sciezka == "/log-wyszukiwan" and self._zaufane():
            # 15.11: log wyszukań (zapytanie, pokazane wyniki, klik, „✗ nie to”) → _dev/log-wyszukiwan/wyszukania.jsonl
            # Plik zostaje w prywatnym repo (WYSLIJ-NA-GITHUB), paczka dla innych pomija _dev/. Raz w tygodniu czyta go
            # _dev/narzedzia/testy/wyszukiwarka/przeglad_logu.py.
            try:
                dl = int(self.headers.get("Content-Length") or 0)
                zd = json.loads(self.rfile.read(min(dl, 300_000)).decode("utf-8")).get("zdarzenia", [])
                folder = os.path.join(FOLDER, "_dev", "log-wyszukiwan")
                os.makedirs(folder, exist_ok=True)
                with open(os.path.join(folder, "wyszukania.jsonl"), "a", encoding="utf-8") as f:
                    for z in zd[:200]:
                        if isinstance(z, dict) and isinstance(z.get("q", ""), str):
                            f.write(json.dumps(z, ensure_ascii=False)[:4000] + "\n")
                return self._json(200, {"ok": True})
            except Exception:
                return self._json(400, {"blad": "zły format"})
        if sciezka == "/lokalny-python/zainstaluj" and self._zaufane():
            try:
                co = json.loads(self.rfile.read(min(int(self.headers.get("Content-Length") or 0), 1000)).decode("utf-8")).get("co")
            except Exception:
                co = None
            if co not in INSTALUJ:
                return self._json(400, {"blad": "nieznany zestaw"})
            if _instalacja["trwa"]:
                return self._json(409, {"blad": "Trwa już instalacja: " + INSTALUJ_OPIS[_instalacja["co"]]})
            threading.Thread(target=_instaluj, args=(co,), daemon=True).start()
            return self._json(200, {"ok": True})
        if sciezka not in ("/lokalny-python/uruchom", "/lokalny-python/zatrzymaj") or not self._zaufane():
            return self._json(403, {"blad": "niedozwolone"})
        if sciezka == "/lokalny-python/zatrzymaj":
            p = _uruchom["proc"]
            if p:
                _uruchom["zatrzymane"] = True
                p.kill()
            return self._json(200, {"ok": bool(p)})
        try:
            dl = int(self.headers.get("Content-Length") or 0)
            kod = json.loads(self.rfile.read(min(dl, 200_000)).decode("utf-8")).get("kod", "")
        except Exception:
            return self._json(400, {"blad": "zły format"})
        if not _uruchom["lock"].acquire(blocking=False):
            return self._json(409, {"blad": "Liczy się już inny przykład — poczekaj albo go zatrzymaj."})
        try:
            return self._json(200, uruchom_kod(kod))
        finally:
            _uruchom["lock"].release()

    def end_headers(self):
        # index.html i dane nie z pamięci przeglądarki — zawsze świeże po nowej paczce
        if self.path.split("?")[0].endswith((".html", "/", ".js", ".json", ".css")):   # lokalnie: zawsze świeże (dane zmieniają się po każdej paczce / auto-autorze)
            self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        super().end_headers()


def serwer_stron(port=8000):
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(("127.0.0.1", port), functools.partial(CichyHandler, directory=FOLDER))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def main():
    print("=" * 60)
    print("  KOMPENDIUM — Python · Analiza danych · Machine Learning")
    print("=" * 60)
    stan = {}

    # 1. spis treści / indeks — przeliczany TYLKO, gdy zmieniły się pliki treści (inaczej start w sekundę)
    import hashlib, glob as _glob
    def _odcisk():   # pliki treści (bez plików, które generator sam zapisuje)
        pliki = sorted(p for p in _glob.glob(os.path.join("data", "kompendium", "**", "*.js"), recursive=True) if "slownik-parametrow" not in p)
        pliki += sorted(_glob.glob(os.path.join("data", "auto", "*.json")))
        pliki += sorted(_glob.glob(os.path.join("_radar", "*.py"))) + ["generuj_manifest.py", os.path.join("js", "lancuch.js"), os.path.join("data", "czytanie.js")]
        return hashlib.md5("|".join(f"{p}:{os.path.getmtime(p)}:{os.path.getsize(p)}" for p in pliki if os.path.exists(p)).encode()).hexdigest()
    odcisk = _odcisk()
    plik_odcisku = os.path.join(LOGI, ".odcisk-manifestu")
    stary = open(plik_odcisku).read().strip() if os.path.exists(plik_odcisku) else ""
    if stary == odcisk and os.path.exists(os.path.join("data", "manifest.js")):
        stan["Spis treści"] = "✓ aktualny (bez zmian w treści)"
    else:
        print("  Odświeżam spis treści i słowniki (po nowej paczce — kilkanaście sekund)…")
        try:
            subprocess.run([PY, "generuj_manifest.py"], stdout=log("manifest"), stderr=subprocess.STDOUT, check=True, cwd=FOLDER)
            open(plik_odcisku, "w").write(_odcisk())
            stan["Spis treści"] = "✓ odświeżony"
        except Exception as e:
            stan["Spis treści"] = "⚠ nie odświeżony (" + type(e).__name__ + ") — strona działa na poprzednim"

    # 2. serwer stron (niezbędny)
    try:
        serwer_stron(8000)
        stan["Strona"] = "✓ http://localhost:8000"
    except OSError:
        stan["Strona"] = "✓ już działa (port 8000 zajęty — pewnie drugie uruchomienie)"

    # 3. szukajka semantyczna
    if importlib.util.find_spec("sentence_transformers"):
        if not port_zajety(8765):
            tlo("serwer-wektorow", [PY, "serwer_wektorow.py"])
        tlo("embeddingi", [PY, "generuj_embeddingi.py"])
        stan["Szukaj semantyczny"] = "✓ pełna jakość (serwer wektorów + przeliczanie nowych wpisów w tle)"
    elif os.path.exists(os.path.join("data", "embeddingi.js")):
        stan["Szukaj semantyczny"] = "◐ tryb zapasowy (model w przeglądarce, mniej trafny) — pełna: pip install sentence-transformers"
    else:
        stan["Szukaj semantyczny"] = "○ tylko po tytułach — brak data/embeddingi.js (skopiuj folder z komputera, na którym działa)"

    # 4. bridge do Claude Code
    node, claude = shutil.which("node"), shutil.which("claude")
    if node and claude:
        odswiezony = False
        if port_zajety(4319):
            h = bridge_stary()
            if h and zamknij_bridge(h):
                odswiezony = True
        if not port_zajety(4319):
            tlo("bridge", [node, os.path.join("bridge", "bridge.js")])
        stan["Claude (Generuj zadanie, Pomóż z kodem)"] = "✓ bridge działa" + (" (stara wersja zamknięta, uruchomiona nowa)" if odswiezony else "")
    else:
        brak = ", ".join(x for x, ok in (("Node.js", node), ("Claude Code", claude)) if not ok)
        stan["Claude (Generuj zadanie, Pomóż z kodem)"] = "○ wyłączone — brak: " + brak

    # 5. Keras / PyTorch liczone na tym komputerze (przycisk „▶ Uruchom u mnie” przy ciemnych blokach)
    w = _wersje_bibliotek()
    jest = [f"{n} {w[n]}" for n in ("keras", "torch", "torchvision", "ultralytics") if w[n]]
    stan["▶ Uruchom u mnie (Keras / PyTorch)"] = ("✓ " + ", ".join(jest) + (f" (backend Keras: {w['backend']})" if w["keras"] else "")) if jest \
        else "○ brak Keras i PyTorch w tym Pythonie (" + PY + ") — instalacja na stronie: Pracownia → 🔧 Ten komputer"

    print()
    for k, v in stan.items():
        print(f"  {k:<42} {v}")
    print()
    print("  Python w przykładach działa w przeglądarce — potrzebny internet (pierwsze uruchomienie pobiera silnik).")
    print("  Logi usług: folder logi\\" if os.name == "nt" else "  Logi usług: folder logi/")
    print()
    print("  ZAMKNIJ TO OKNO (albo Ctrl+C), żeby wyłączyć kompendium.")
    print("=" * 60)
    time.sleep(1.5)
    webbrowser.open("http://localhost:8000")
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        pass
    finally:
        zatrzymaj_wszystko()


if __name__ == "__main__":
    main()
