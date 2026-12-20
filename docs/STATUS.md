# Status

Stand: 2026-12-20, zuletzt von: Claude (Sitzung F6)

## In Arbeit

- F6 Kunst-Werkstatt: Brett für Chipstorm, Prompts, Zuschneider (`skills/brett/cut.py`) und
  8 Richtungen im Spiel stehen. Es fehlen die Bilder aus Gemini, dann Einbau, Bilder aus dem
  Spiel und RIGHTS.

## Für den Besitzer zu tun

- Die 4 Prompts aus `Chipstorm/art/board/PROMPTS.md` in der Gemini-App ausführen und die
  Bilder an Claude schicken (Kunst-Brett Chipstorm).
- Hermes sagen: Ponytail entfernen, sein Regelwerk nicht auf GitHub stellen, die Regeln aus
  `BanioX/gamedev-rulebook` lesen und die Wochenschau als Datei liefern (D-008).
- Gemini-Schlüssel am Computer eintragen.
- Entscheiden, ob das Repo öffentlich bleibt (privat geht als Marktplatz genauso).
- Entscheiden, unter welcher Lizenz das Regelbuch steht (ohne Lizenz darf es niemand sonst nutzen).

## Neu

- F6: `/brett` für jedes Spiel. Brett als Design-Seite, Prompts A und B als MD und ZIP,
  Zuschneider (Grund weg, Raster, Palette, Kontur, Spiegeln). Chipstorm kann KI-Blätter laden,
  Figuren mit 8 Richtungen, Explosionen bis 8 Bilder.
- Übergabe an andere KIs (Antigravity, Codex, Gemini) immer als MD-Datei oder ZIP, nichts zum
  Deuten (`rules/ai-relay.md`).
- Stand von Hermes geprüft: Nützliches übernommen (Messung, Werkzeuge, Wochenschau),
  Doppeltes verworfen. Ein Regelbuch, eine Quelle (D-008).
- F3: Vorlage für ein neues Spiel. `/neues-spiel` legt ein kleines lauffähiges Spiel an
  (Phaser, Spielstand, Deutsch und Englisch, Wiki, Balance-Probe, CI). Die Prüfung des
  Regelbuchs legt bei jeder Änderung ein Probe-Spiel an und prüft es ganz.
- F2: alle 32 Regeln ganz ausgeschrieben, 6 Helfer (`agents/`), 6 neue Kurzbefehle
  (playtest, balance, vorschau, uebernehmen, aufraeumen, veroeffentlichen).
- `sitzung-ende` sagt jetzt, dass die alte Sitzung archiviert werden kann.
- Werkbank (D-007): Planen, Tun, Prüfen, Lernen mit dir und deinen KIs, in `rules/ai-relay.md`.
- Ponytail geprüft: passt zu «weniger ist mehr», kommt in den Messtest (Radar: trial).
- Privates Repo `inspiration` steht.
- Messtest (F1b): graphify spart 12 % Tokens und die Hälfte der Suchschritte, Einsatz nach Bedarf. Ponytail brachte nichts, abgelehnt.

## Nächster Schritt

- F6 abschliessen, sobald die Bilder da sind: zuschneiden, in Chipstorm einbauen, Bilder aus
  dem Spiel aufs Brett, Zeilen in `docs/RIGHTS.md`. Danach F4.
