## Audacity-Textmarken in Kapitelzeitstempel umwandeln

Exportiere in Audacity eine Textspur als Standard-TXT-Datei. Öffne sie hier oder füge die Zeilen ein. Der Konverter erkennt das Format anhand der ersten nicht leeren Zeile und behält die ursprüngliche Reihenfolge bei. Alles läuft im Browser.

In einer [Standard-Textmarkendatei von Audacity](https://manual.audacityteam.org/man/importing_and_exporting_labels.html) trennen Tabulatoren Anfangssekunden, Endsekunden und optionalen Text. Eine Punktmarke hat gleiche Zeiten. Ein Bereich endet später. Der folgende Bereich beginnt bei 65.25 Sekunden.

```text
65.250000	80.500000	Aufnahmetipps
```

Das Ergebnis ist `01:05.25–01:20.5 Aufnahmetipps`. Für `01:05 Aufnahmetipps` in einer Beschreibung wähle Anfänge in ganzen Sekunden. Dabei wird das Ende entfernt und abgerundet. Bewahre die Originaldatei für genaue Zeiten auf.

## Zeitstempel in Audacity importieren

Füge pro Zeile einen Eintrag ein, etwa `00:00 Willkommen` oder `1:02:03 Fragen`. Verbinde bei einem Bereich beide Zeiten ohne Leerzeichen mit einem Binde- oder Gedankenstrich. Verwende bis zu sechs Nachkommastellen. Lade die TXT-Datei herunter und importiere sie in Audacity als Textmarken. Kapitelanfänge werden zu Punktmarken.

Verwende echte Tabulatoren zwischen den Spalten. Nutze Standardexporte ohne Frequenzzeilen. Audiodateien, Projektdateien und SRT-Untertitelblöcke gehören nicht zu diesem Format.

## Vor der Veröffentlichung von Kapiteln

Beginne für [YouTube-Kapitel](https://support.google.com/youtube/answer/9884579) bei `00:00`, gib mindestens drei aufsteigende Zeitstempel an und plane mindestens zehn Sekunden pro Kapitel ein, auch für das letzte. Prüfe die Gesamtdauer anhand des Videos. Für Podcast-Notizen und JSON übergib die Kapitelanfänge an den [Podcast-Kapitelgenerator](/de/tools/podcast-chapter-generator/).
