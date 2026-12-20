# gamedev-rulebook

Das gemeinsame Gehirn für alle Spiele: Regeln, Kurzbefehle, Helfer und Wissen für die
Spielentwicklung mit Claude. Es ist projektneutral und gilt für jedes Spiel-Repo, das es einbindet.

**Ziel:** Spiele veröffentlichen, fair Geld verdienen, aus eigenen und fremden Fehlern lernen.

## So benutzt du es

Du musst nichts lesen und keinen Code verstehen. In einer Sitzung reichen diese Sätze:

| Du sagst | Claude macht |
|---|---|
| `/lotse` oder «wo soll ich ansetzen?» | sagt dir, was heute dran ist und was du ignorieren kannst |
| `/weiter F3` oder «mach weiter» | liest Status und Fahrplan und arbeitet an der Aufgabe |
| `/einschaetzen <Link>` | prüft ein Werkzeug oder Video aus YouTube, TikTok oder Instagram: übernehmen, beobachten oder ignorieren |
| `/inspiration` + Bilder oder Links | bewertet deine Screenshots und Videos wie eine Pinnwand: übernehmen, beobachten, verwerfen |
| `/brett` | Kunst-Werkstatt je Spiel: Brett mit Stil und Vorlagen, Prompts für deine Bild-KI, zuschneiden und einbauen |
| `/idee ...` | parkt eine Idee, ohne die Arbeit zu unterbrechen |
| `/befragen` | klärt offene Entscheide in Runden, mit Empfehlung |
| `/status` | Stand in 10 Zeilen |
| `/sitzung-ende` oder «Schluss» | schreibt den Stand auf, lernt daraus, fasst zusammen |

## Was drin ist

- **Regeln** (`plugins/gamedev/rules/`): 35 Themen von Engine bis Werkzeugkasten. Oben in jeder Datei
  steht ein kurzer deutscher Kasten. `CORE.md` lädt jede Sitzung automatisch.
- **Wissen** (`plugins/gamedev/knowledge/`): eigene Fehler mit Beleg, Rückblicke anderer
  Spiele, das Radar mit neuen Werkzeugen und Chipstorm als Vorbild.
- **Vorlagen** (`plugins/gamedev/templates/`): ein lauffähiges kleines Spiel nach dem Vorbild
  Chipstorm (mit `/neues-spiel` angelegt) und dazu Status, Fahrplan, Entscheide, Ideen,
  Stil-Bibel, Rechte und Kosten.

## Wie es sich selbst verbessert

Nach jeder Sitzung kommt eine Lehre dazu. Jeden Tag sammelt ein Radar Neues aus dem Netz, jede
Woche wird das Beste geprüft und eingebaut, jeden Monat wird aufgeräumt. Weniger ist mehr:
Pro Woche kommen höchstens drei Neuerungen dazu, und Fremdes wird nie blind übernommen.

## Einbinden in ein Spiel-Repo

Einmalig in einer Sitzung:

```
/plugin install gamedev --marketplace BanioX/gamedev-rulebook
```

Oder fest für alle Sitzungen eines Spiels, in `.claude/settings.json`:

```json
{
  "extraKnownMarketplaces": {
    "gamedev-rulebook": { "source": { "source": "github", "repo": "BanioX/gamedev-rulebook" } }
  },
  "enabledPlugins": { "gamedev@gamedev-rulebook": true }
}
```
