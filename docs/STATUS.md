# Status

Stand: 2026-12-20, zuletzt von: Claude (Sitzung Werkstatt: Standbilder)

## In Arbeit

- F6 Kunst-Werkstatt: Die Figur ist fertig. Bit aus Nano Banana 3 steht in Chipstorm, in
  8 Richtungen, atmet, hüpft beim Gehen und blinzelt; Herkunft in `docs/RIGHTS.md`. Die
  Explosion ist in der Werkstatt gewählt und als Atlas gebaut, im Spiel fehlt sie noch.
- Standbilder: Die Werkstatt bestellt jetzt auch ein grosses Bild in zwei Richtungen, zeigt
  alle Versuche auf einer Tafel fürs Handy und hält die Auswahl nach Kürzel (A1, B2) fest.
  Der erste Bildauftrag (ein Ziel-Aussehen) liegt beim Besitzer. Die Übergabe der Werkstatt
  steht in deren `docs/UEBERGABE.md`.

## Für den Besitzer zu tun

- Bildauftrag «Ziel-Aussehen»: beide Prompts in der Gemini-App und in ChatGPT ausführen, das
  Bild aus dem Spiel anhängen, die Ergebnisse als PNG an Claude schicken. Oder einem Agenten
  mit Bildwerkzeug den Auftrag aus der Werkstatt geben.
- Wer Claude die Gemini-App selbst bedienen lassen will: eine Sitzung in der Claude-App auf dem
  PC starten (Computer-Bedienung); eine Cloud-Sitzung kommt nicht an den PC.
- Hermes sagen: Ponytail entfernen, sein Regelwerk nicht auf GitHub stellen, die Regeln aus
  `BanioX/gamedev-rulebook` lesen und die Wochenschau als Datei liefern (D-008).
- Gemini-Schlüssel am Computer eintragen.
- Entscheiden, ob das Repo öffentlich bleibt (privat geht als Marktplatz genauso).
- Entscheiden, unter welcher Lizenz das Regelbuch steht (ohne Lizenz darf es niemand sonst nutzen).

## Neu

- Standbilder im Kurzbefehl `/brett` (Abschnitt 4): Ziel-Aussehen, Titel- und Ladenbilder als
  ein grosses Bild in zwei Richtungen, dieselbe Szene aus dem eigenen Spiel als Anhang, jeder
  Versuch mit festem Kürzel auf einer Tafel. Lehre aus der ersten Design-Recherche: Jedes
  Vorbild trägt die Angabe, wie es gelesen wurde (Seite geöffnet, Suchauszug, Gedächtnis).

- F6: Zuschneider liest das Pixelraster des Bildes (`--native`) statt es weich zu rechnen,
  und hält jede Figur bei ihren eigenen Farben (`--use`). Vorlage für Prompts mit genauen
  Schritten je App und Sätzen zum Reparieren (`skills/brett/prompt-template.md`). Regel
  «Leben ohne neue Bilder»: atmen, hüpfen, schwanken, blinzeln (`rules/animation.md`).
  Vergleich der Bild-KIs: Nano Banana 3 zuerst, ChatGPT wenn es nah an alter Kunst bleiben soll.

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

- F4: das Regelbuch in einem Spiel-Repo einbinden und dort `/lotse` und `/weiter` prüfen.
  F6 schliesst ab, sobald die gewählten Bilder im Spiel eingebaut sind (Auswahl und Bilder aus
  dem Spiel aufs Brett, Zeile in `docs/RIGHTS.md`).
