## Welche Discord-Nachrichten kann ich exportieren?

Dein [Discord-Datenpaket](https://support.discord.com/hc/de/articles/360004957991) enthält Nachrichten, die **du selbst gesendet hast**, aus Direktnachrichten, Gruppenchats und Serverkanälen. Fordere sie unter Benutzereinstellungen → Daten & Datenschutz an. Antworten anderer und von dir gelöschte Nachrichten fehlen. Daher lässt sich kein vollständiger Gesprächsverlauf rekonstruieren.

## Kanäle zusammenführen oder einzeln exportieren

Öffne das ZIP-Archiv, um die Kanalordner zusammenzuführen. Nur die JSON-Dateien mit Nachrichten werden gelesen. Für einen einzelnen Kanal entpacke dessen `messages.json` und öffne sie separat. Ältere Pakete enthalten mit `messages.csv` bereits eine CSV-Datei, die dieses Tool nicht verarbeitet.

Grenzen: 512 MiB pro ZIP oder insgesamt, 32 MiB pro Nachrichtendatei und 500.000 Nachrichten.

Jede Zeile enthält den ursprünglichen Zeitstempel, die Nachrichten-ID, den Text und Links zu Anhängen. Bei einer Nachricht aus `Messages/c123456789012345678/messages.json` steht in der Spalte `channel_id` der Wert `123456789012345678`. Bei einer einzelnen JSON-Datei fehlt der Ordnername und die Spalte bleibt leer. Die Links können ablaufen. Anhänge werden nicht heruntergeladen.

## Lange IDs in Excel erhalten

Wähle **Daten → Aus Text/CSV** und stelle beide ID-Spalten vor dem Laden auf **Text**. Beim direkten Öffnen kann Excel IDs mit mehr als 15 Stellen runden. Die UTF-8-Datei nutzt Kommas als Trennzeichen und Anführungszeichen für Zeilenumbrüche innerhalb einer Nachricht. Ein vorangestellter Apostroph schützt vor einer Interpretation als Formel.

Filtere im [CSV-Editor](../csv-editor/) nach Kanal. Prüfe vor dem Teilen eines Auszugs die Texte auf private Angaben und [entferne sensible Spalten](../csv-column-redactor/) wie die Links zu Anhängen.
