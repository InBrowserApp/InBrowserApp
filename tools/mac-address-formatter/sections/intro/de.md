## MAC-Adressen zwischen Formaten umwandeln

Fügen Sie pro Zeile eine 48-Bit-MAC-Adresse ein. Die Zeilen können unterschiedliche Formate enthalten. Wählen Sie ein Ausgabeformat und bei Bedarf Kleinbuchstaben. Kopieren Sie die formatierte Spalte in eine Tabelle oder laden Sie eine Textdatei herunter. Die Liste bleibt in Ihrem Browser.

Ein Windows-Inventarexport kann beispielsweise `00-00-5E-00-53-AB` anzeigen, während ein Cisco-Switch dieselbe Adresse als `0000.5e00.53ab` aufführt. Formatieren Sie beide Listen für den Vergleich gleich und verwenden Sie den [Listenvergleich](../list-comparer/).

## Vier Schreibweisen derselben Adresse

- **Doppelpunkte** trennen sechs Bytes, etwa `00:00:5E:00:53:AB`.
- **Bindestriche** trennen ebenfalls Bytes, etwa `00-00-5E-00-53-AB`.
- **Cisco-Punkte** trennen drei Gruppen aus vier Zeichen, etwa `0000.5E00.53AB`.
- **Hexadezimal ohne Trennzeichen** verwendet alle 12 Zeichen, etwa `00005E0053AB`.

Beim Ändern der Trennzeichen oder der Groß- und Kleinschreibung bleiben alle 48 Bits erhalten. Führende Nullen, Duplikate und die Reihenfolge nicht leerer Zeilen bleiben erhalten. Formatieren Sie Tabellenzellen vor dem Einfügen als Text, um eine automatische Zahlenumwandlung zu vermeiden.

## Warum ist eine Zeile ungültig?

Verwenden Sie die Ziffern `0–9` und die Buchstaben `A–F` oder `a–f`. Prüfen Sie auf fehlende Nullen, gemischte Trennzeichen und zusätzliche Spalten. Ein Herstellerpräfix oder ein 64-Bit-Bezeichner ist keine vollständige 48-Bit-Adresse. Wählen Sie vor dem Export die erste ungültige Zeile zur Korrektur aus. Pro Durchgang sind bis zu 5.000 Adressen und 100.000 Zeichen erlaubt.

Das Tool prüft nur die Syntax. Es überprüft weder den Gerätebesitz noch ändert es Netzwerkeinstellungen. Für ein registriertes Präfix verwenden Sie die [MAC-Adresssuche](../mac-address-lookup/).
