## Eine HAR-Datei in Excel oder Google Sheets öffnen

Öffne den Netzwerkbereich in den Entwicklertools deines Browsers. Lade die Seite neu oder wiederhole die Aktion, die du messen möchtest, und exportiere die Aufzeichnung als HAR-Datei. Nutze nach Möglichkeit den bereinigten Export. Lege die Datei hier ab, prüfe die Vorschau und lade die UTF-8-CSV herunter. Wähle beim Import in eine Tabellenkalkulation das Komma als Trennzeichen.

Eine HAR-Datei (HTTP Archive) speichert Netzwerkanfragen als verschachteltes JSON. Jeder Eintrag in `log.entries` wird in ursprünglicher Reihenfolge zu einer CSV-Zeile. Wiederholte Anfragen und Weiterleitungen bleiben getrennt. Die Grenzen liegen bei 20 MiB und 20000 Anfragen.

## Langsame oder große Anfragen finden

Sortiere `duration_ms` absteigend, um die langsamsten Anfragen zu finden. Vergleiche den Datenverkehr, indem du die verfügbaren Werte in `transfer_bytes` pro `host` summierst. Dauerte eine Anfrage etwa 850 ms und betrug `wait_ms` 700, entfiel der größte Teil auf das Warten bis zum Beginn der Antwort.

- **Zeitmessung**. Die Phasenspalten verwenden Millisekunden. Die TLS-Zeit in `ssl_ms` ist in `connect_ms` enthalten. Wer beide addiert, zählt sie doppelt. Anfragen können sich überlappen, sodass die Summe ihrer Dauer die Ladezeit überschätzen kann.
- **Größe**. `body_bytes` misst den aufgezeichneten Antwortinhalt und `content_bytes` dessen dekodierte Größe. `transfer_bytes` ist verfügbar, wenn der Browser `_transferSize` aufgezeichnet hat. Fehlende Messungen und negative Platzhalter bleiben leer. Null bleibt null.
- **Status**. Der Status 0 bedeutet, dass kein HTTP-Antwortstatus aufgezeichnet wurde. Mit der [HAR-Netzwerkanalyse](../har-analyzer/) kannst du eine Anfrage im Wasserfalldiagramm untersuchen.

## Was die CSV auslässt

Der Export lässt Header, Cookies, Anfrage- und Antwortinhalte, URL-Zugangsdaten, Abfragezeichenfolgen und Fragmente aus. Host und Pfad werden nur für gültige HTTP- und HTTPS-URLs ausgefüllt. Pfade können dennoch Namen oder Konto-IDs enthalten. Prüfe die CSV vor dem Teilen. Ein vorangestellter Apostroph schützt Text, den Tabellenprogramme als Formel interpretieren könnten.

Um eine Aufzeichnung im HAR-Format zu teilen, nutze [HAR-Dateien bereinigen](../har-sanitizer/). Für den Vergleich zweier Seitenaufrufe nutze [HAR-Dateien vergleichen](../har-compare/).
