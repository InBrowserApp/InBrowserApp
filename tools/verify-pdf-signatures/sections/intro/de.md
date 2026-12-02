## So prüfst du digitale Signaturen in einer PDF

Wähle eine erhaltene PDF, etwa einen Vertrag, eine Rechnung oder einen Bericht. Die Prüfung startet automatisch und zeigt ein Ergebnis für jede eingebettete digitale Signatur und jeden Dokumentzeitstempel. Die PDF bleibt in deinem Browser. Wähle **Signierte Beispiel-PDF testen**, um das Prüfergebnis einer zertifikatsbasierten Signatur anzusehen.

## Das Ergebnis der Integritätsprüfung verstehen

**Signierter Inhalt unverändert** bedeutet, dass die kryptografische Signatur mit der aktuellen PDF übereinstimmt. Bei **Änderungen nach der Signatur** stimmt die Signatur mit einer früheren Version überein. Die Datei enthält später hinzugefügte Daten. Weitere Unterschriften, Änderungen an Formularfeldern oder ergänzende Prüfdaten können eine neue Version erzeugen. Prüfe bei mehrfach signierten Dokumenten die Ergebnisse für jede Signatur.

Bei **Signatur stimmt nicht überein** ist die Integritätsprüfung der signierten Bytes oder der Signaturdaten fehlgeschlagen. Ein separates Ergebnis weist auf eine nicht unterstützte Signatur oder fehlende Prüfdaten hin. Auch bei **Keine digitalen Signaturen gefunden** kann die PDF ein sichtbares Bild einer Unterschrift oder ein leeres Unterschriftsfeld enthalten.

## Signaturzertifikat und Fingerabdruck lesen

Öffne **Signaturdetails**, um den Zertifikatsinhaber, den Aussteller, die Gültigkeitsdaten und den SHA-256-Fingerabdruck anzusehen, sofern diese Angaben verfügbar sind. Das Zertifikat ist in der signierten Datei enthalten. Um zu prüfen, wem es gehört oder ob es widerrufen wurde, vergleiche es mit einem Zertifikat aus einer vertrauenswürdigen Quelle und beachte die Prüfverfahren deiner Organisation. Der in der PDF angegebene Signaturzeitpunkt kann von der Uhr des Unterzeichners stammen.

## Welche PDF-Signaturformate lassen sich prüfen?

Das Werkzeug prüft CMS- oder PKCS#7-Signaturen im Detached-Format, PAdES-Signaturen mit `ETSI.CAdES.detached` und Dokumentzeitstempel nach RFC 3161. Ein Dokumentzeitstempel verknüpft eine PDF-Version mit einer von einem Zeitstempeldienst erfassten Zeitangabe. Zertifikatsvertrauen und Widerruf müssen separat geprüft werden.
