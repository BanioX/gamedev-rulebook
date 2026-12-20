# Entscheide

## D-001 Übernehmen von Änderungen am Regelbuch (2026-12-20)

Entscheid: Claude übernimmt Änderungen am Regelbuch selbst, sobald die Prüfung grün ist, und
meldet sie in der Wochen-Zusammenfassung. Ausnahme: Änderungen an Regeln zu Geld,
Veröffentlichen, Namen oder Recht brauchen das Ja des Besitzers.
Grund: Der Besitzer will, dass sich das Regelbuch ständig selbst verbessert. Text lässt sich
leicht zurückdrehen. Der Besitzer kann jederzeit verlangen, jede Änderung einzeln zu bestätigen.

## D-002 Verteilung als Plugin (2026-12-20)

Entscheid: Das Regelbuch ist ein Plugin-Marktplatz; Spiel-Repos aktivieren das Plugin `gamedev`.
Grund: Eine Änderung gilt sofort in allen Repos, keine Kopien, die auseinanderlaufen.

## D-003 Sprache (2026-12-20)

Entscheid: Regeln auf Englisch, je Datei ein deutscher Kasten; Dokumente für den Besitzer auf
Deutsch ohne scharfes S. Grund: Claude liest Englisch am genauesten, der Besitzer liest Deutsch.

## D-004 Engine je Spiel (2026-12-20)

Entscheid: Keine feste Engine; die Wahl folgt den Kriterien in `rules/engine.md`, Standard ist
Web-Technik nach dem Vorbild Chipstorm. Grund: Wunsch des Besitzers; Web-Technik lässt sich in
der Cloud ohne Bildschirm bauen und testen.

## D-005 Vorbild Chipstorm (2026-12-20)

Entscheid: Chipstorm ist das Referenz-Spiel (`knowledge/reference-chipstorm.md`).
Grund: nach Einschätzung des Besitzers das beste bisherige Ergebnis; sauber getrennte Logik,
Simulation, Wiki, Trailer und Anleitung aus dem Spiel.

## D-006 Wächter des Ziels (2026-12-20)

Entscheid: Claude darf Änderungen ablehnen, die dem Ziel schaden (veröffentlichen, verdienen,
lernen), auch wenn der Besitzer sie wünscht. Immer offen mit Grund und besserem Vorschlag; mit
«trotzdem» entscheidet der Besitzer. Grund: ausdrücklicher Wunsch des Besitzers.

## D-007 Die Werkbank (2026-12-20)

Entscheid: Mensch und KIs arbeiten im Kreis Planen, Tun, Prüfen, Lernen (`rules/ai-relay.md`).
Der Besitzer schreibt frei an einem Ort, Claude sortiert, eine zweite KI prüft nur grosse oder
heikle Pläne, Claude baut, ein frischer Prüfer und der Besitzer testen. Kein eigenes System,
kein neuer Server: Die Werkbank ist eine Regel, weitere KIs werden nach Bedarf eingesteckt.
Grund: Wunsch des Besitzers (alle Möglichkeiten verbinden, nach Bedarf). Ein eigenes
Steuer-System zu bauen hielte vom Ziel ab (D-006), darum zuerst die schlanke Form.

## D-009 KI-Bilder für Figuren und Effekte (2026-12-20)

Entscheid: Figuren, Bosse und Effekte dürfen aus Bild-KIs kommen (Gemini-App, ChatGPT und
ähnliche), über das Brett je Spiel aus F6: Claude schreibt die Prompts und Entwürfe, die KI
zeichnet je zwei Versuche, der Besitzer wählt, Claude schneidet die Blätter zu, baut sie ein und
prüft sie im Spiel. Böden, Teilchen, Oberfläche und Icons entstehen weiter aus Code. Jedes
KI-Bild bekommt eine Zeile in `docs/RIGHTS.md` (Werkzeug, Datum, Prompt, Vorlagen mit Lizenz).
Grund: Ja des Besitzers: «KI-Bilder und KI-Inhalte sind Go-to, da ich nicht mal Strichmännchen
zeichnen kann.» Grafik aus Code stösst bei Figuren und grossen Effekten an Grenzen.

## D-008 Ein Regelbuch, eine Quelle (2026-12-20)

Entscheid: Dieses Repo ist die einzige Quelle des Regelbuchs. Das lokale Regelwerk von Hermes
(Commit `b58309e`, als Bundle gesichert) bleibt Archiv und wird
nicht auf GitHub gestellt. Hermes liest die Regeln hier und liefert Funde als Datei; Claude
sortiert sie ein (Radar, Regeln) wie jedes andere Paket der Werkbank (D-007).
Übernommen aus Hermes' Stand: seine graphify-Messung an aschenmond, Repomix und Gitingest für
die Weitergabe ganzer Repos an andere KIs, der Hinweis auf Agent Skills in Phaser 4.3, Hermes
als Lieferant der Wochenschau.
Nicht übernommen: weitere Coding-Agenten (Pi, OpenCode, Kilo, Junie, Aura; Überschneidung),
Ponytail (an Chipstorm ohne Gewinn gemessen), eine eigene Spiel-Vorlage (die Vorlage
`neues-spiel` aus F3 ersetzt sie), Regeln, die hier schon stehen (Rollen, Trichter,
Veröffentlichen nur mit Ja, Modell-Wahl, Sitzungsdisziplin).
Grund: Zwei Regelbücher laufen auseinander, wie Kopien in jedem Spiel-Repo (D-002). Der Besitzer
wünscht: «Nimm mit, was sinnvoll ist, verwirf, was nicht sinnvoll ist oder schon existiert.»

