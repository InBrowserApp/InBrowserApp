## So extrahierst du E-Mail-Adressen aus Text

Füge die Empfängerzeile einer Nachricht, Besprechungsnotizen oder Tabellenzellen ein. Die Liste aktualisiert sich während der Eingabe. Namen, spitze Klammern und umgebende Satzzeichen werden weggelassen. Kopiere die Adressen oder lade eine reine Textdatei mit einer Adresse pro Zeile herunter.

Zum Beispiel enthält `Ana <Ana@example.org>, sam+team@events.example.com, Ana@EXAMPLE.ORG` drei Treffer. Mit aktiviertem **Duplikate entfernen** enthält die Liste zwei Adressen in ihrer ursprünglichen Reihenfolge.

- `Ana@example.org`
- `sam+team@events.example.com`

## Welche Adressen gelten als Duplikate?

Bei Domainnamen wird die Groß- und Kleinschreibung ignoriert, daher bleibt die erste Schreibweise von `Ana@example.org` erhalten. Beim Teil vor dem @-Zeichen kann die Schreibweise relevant sein. Der Extraktor behandelt `Ana@example.org`, `ana@example.org` und `Ana+work@example.org` getrennt. Anbieterspezifische Regeln für Punkte oder Plus-Zusätze werden nicht angewendet. Deaktiviere das Entfernen von Duplikaten, um jedes Vorkommen zu behalten.

## Was erkennt der Extraktor?

Er sucht nach üblichen ASCII-E-Mail-Adressen mit einer Domain mit Punkt, einschließlich Subdomains und Plus-Zusätzen. Lokale Teile in Anführungszeichen, Nicht-ASCII-Adressen und verschleierte Formen wie `name [at] example.com` werden nicht erfasst. Prüfe die Liste vor der Verwendung, besonders wenn die Quelle Code oder URLs enthält.

Der Text bleibt im Browser. Das Tool öffnet keine Links und kontaktiert keine Mailserver. Ein Treffer beweist nicht, dass das Postfach existiert. Mit dem [E-Mail-Validator](/de/tools/email-validator/) kannst du die Syntax einer einzelnen Adresse prüfen.
