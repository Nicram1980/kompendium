# Bridge Kompendium (Etap 3 — fundament)

Lokalny pośrednik między stroną a **Claude Code**. Pozwala funkcji „Generuj zadanie"
w dziale **Pracownia** wołać `claude -p` (Claude Code headless, subskrypcja Pro,
**bez klucza API**) i dostawać wygenerowane zadanie.

## Wymagania
- **Node.js** (dowolna aktualna wersja) — sprawdź: `node -v`
- **Claude Code** zainstalowany i zalogowany — sprawdź: `claude -p "napisz OK"`

## Uruchomienie
W katalogu strony:

```bash
node bridge/bridge.js
```

Zobaczysz `Bridge Kompendium działa: http://localhost:4319`.
Zostaw to okno otwarte. W przeglądarce: **Pracownia → Generuj zadanie** — status
powinien pokazać **„● Claude Code połączony"**. Przełącz tryb na **Claude Code**
i kliknij **Generuj**.

## Opcje (zmienne środowiskowe)
| Zmienna | Domyślnie | Opis |
|---|---|---|
| `PORT` | `4319` | port nasłuchu |
| `CLAUDE_CMD` | `claude` | nazwa/ścieżka polecenia Claude Code |
| `CLAUDE_MODEL` | (puste) | model, np. `opus`, `sonnet` |
| `CLAUDE_TIMEOUT_MS` | `120000` | limit czasu jednego wywołania (ms) |

Przykład z wyborem modelu:
```bash
CLAUDE_MODEL=opus node bridge/bridge.js
```

## Bezpieczeństwo
Serwer nasłuchuje **tylko na 127.0.0.1** (localhost) — niedostępny z sieci.
To użytek **prywatny, jednoosobowy** (zgodny z warunkami Claude Code). Nie wystawiaj
go publicznie ani nie uruchamiaj jako współdzielonej usługi.

## Uwaga o trybie offline strony
Strona działa z `file://`. Wywołanie `fetch` z `file://` do `http://localhost` bywa
w niektórych przeglądarkach blokowane. Jeśli status uparcie pokazuje „niepodłączony"
mimo działającego bridge, sprawdź konsolę (F12) — jeśli to blokada CORS/mixed-content,
alternatywą jest serwowanie strony przez lokalny serwer HTTP (np. `python -m http.server`)
zamiast `file://`. Tryb „Bez AI" działa niezależnie od tego.

## Uruchamianie „niewidoczne" / autostart
Żeby nie widzieć okna konsoli i nie odpalać niczego ręcznie:

**Windows** — dwuklik `bridge/start-bridge-hidden.vbs` (uruchamia node w tle, bez okna).
Autostart przy logowaniu: `Win+R` → `shell:startup` → wrzuć tam skrót do `start-bridge-hidden.vbs`.
Zatrzymanie: Menedżer zadań → zakończ `node.exe`.

**macOS** — utwórz LaunchAgent `~/Library/LaunchAgents/local.kompendium.bridge.plist`
z `ProgramArguments` = `node /pełna/ścieżka/bridge/bridge.js` i `RunAtLoad=true`, potem
`launchctl load ...plist`. Zatrzymanie: `launchctl unload ...plist`.

**Linux** — usługa użytkownika systemd `~/.config/systemd/user/kompendium-bridge.service`
(`ExecStart=node /pełna/ścieżka/bridge/bridge.js`), potem
`systemctl --user enable --now kompendium-bridge`.

We wszystkich przypadkach bridge działa w tle, a strona sama go wykrywa (status „● Claude Code połączony").

## Jeden klik: bridge + strona (najwygodniej)
W GŁÓWNYM folderze (obok `index.html`) są launchery uruchamiające pośrednik **i** otwierające stronę za jednym razem:

- **Windows:** `START-Kompendium.bat` (widać okno pośrednika) lub `START-Kompendium-hidden.vbs` (pośrednik w tle, bez okna).
- **macOS:** `START-Kompendium.command`
- **Linux:** `START-Kompendium.sh`

Dwuklik → pośrednik wstaje, po ~2 s otwiera się strona. Bridge zostaje aktywny, dopóki nie zamkniesz jego okna (wersja `.bat`) albo nie wylogujesz/zrestartujesz komputera (wersja `.vbs`).

Jeśli chcesz start automatyczny przy włączeniu komputera — patrz sekcja „Uruchamianie niewidoczne / autostart" powyżej (skrót do `.vbs` w `shell:startup`).
