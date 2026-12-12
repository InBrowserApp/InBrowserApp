## Felder in JSON schwärzen

Füge ein JSON-Objekt oder Array ein oder öffne eine UTF-8-Datei. Wähle **Felder suchen**, um Feldnamen und ihre Häufigkeit zu sehen. Häufige Namen wie `email`, `password` und `access_token` sind vorausgewählt. Durchsuche die Liste und wähle weitere Felder aus, die du verbergen möchtest. Die Suche filtert nur die Liste. Deine Auswahl gilt weiterhin für das gesamte Dokument.

Prüfe **Geschwärztes JSON**, bevor du es kopierst oder herunterlädst. **Original bearbeiten** führt zur Eingabe zurück. Die Verarbeitung erfolgt lokal im Browser.

## Was geschieht mit verschachtelten Objekten und Arrays?

Die Auswahl von `email` ersetzt jeden Wert mit genau diesem Namen, auch innerhalb von Arrays. Beispielsweise wird `{"user":{"email":"ada@example.com","id":42}}` zu `{"user":{"email":"[REDACTED]","id":42}}`. Der Name `Email` ist eine separate Auswahl. Kommt ein Name zweimal im selben Objekt vor, werden beide Werte ersetzt.

Die Auswahl von `user` ergibt im selben Beispiel `{"user":"[REDACTED]"}`. Das gesamte Objekt wird durch eine Zeichenfolge ersetzt, sodass ausgewählte Felder darin nicht zusätzlich zur Anzahl der Ersetzungen zählen. Dasselbe gilt für Arrays. Nicht ausgewählte Werte behalten ihre ursprüngliche Schreibweise, auch große numerische Identifikatoren.

## Was sollte ich vor dem Teilen von JSON prüfen?

Vorschläge beruhen auf Feldnamen. Vertrauliche Angaben können weiterhin in einem Schlüssel, einer URL, einer Nachricht oder einer Zeichenfolge mit weiterem JSON stehen. Lies das Ergebnis und prüfe die von deiner Anwendung verwendeten Felder. Ein Platzhalter ändert den Typ einer Zahl, eines Objekts oder Arrays in eine Zeichenfolge. Nutze die geschwärzte Kopie als Beispiel und bewahre das Original für Anwendungen auf, die die ursprünglichen Typen benötigen.
