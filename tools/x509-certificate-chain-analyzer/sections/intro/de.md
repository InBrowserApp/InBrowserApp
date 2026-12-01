## Eine PEM-Zertifikatskette prüfen

Öffne eine PEM-Datei mit Zertifikaten, etwa `fullchain.pem`, oder füge die Zertifikatsblöcke ein. Beginne mit dem Endzertifikat. Danach folgen die Zwischenzertifikate in der Reihenfolge ihrer Aussteller. Wenn du das Stammzertifikat hast, kannst du es als letzten Block hinzufügen. Wähle **Kette prüfen**, um für jedes Zertifikat den Aussteller, die Gültigkeitsdaten in UTC und das Ergebnis der Signaturprüfung zu sehen.

## Fehlende oder falsche Aussteller erkennen

Jedes Zertifikat wird mit dem nächsten Zertifikat in der Sammlung geprüft. Wenn der Ausstellername abweicht, kontrolliere die Reihenfolge und prüfe, ob ein Zwischenzertifikat fehlt. Wenn die Namen übereinstimmen und die Signaturprüfung scheitert, kann es sich um einen Aussteller mit demselben Namen und einem anderen Schlüssel handeln. Das Tool prüft auch die CA-Basisbeschränkungen des Ausstellers, die Schlüsselverwendung zum Signieren von Zertifikaten, sofern angegeben, und die maximale Pfadlänge.

TLS-Server senden in der Regel das Endzertifikat und die Zwischenzertifikate. Wenn der Aussteller des letzten Zertifikats in der Sammlung fehlt, prüfe, ob dein Server ein Zwischenzertifikat mitsenden muss oder ob deine Clients dem Stammzertifikat bereits vertrauen. Eine gültige Selbstsignatur lässt sich mit dem öffentlichen Schlüssel des Zertifikats selbst prüfen. Ob es vertrauenswürdig ist, hängt von den im Client hinterlegten Vertrauensankern ab.

## Gültigkeit und Vertrauen einordnen

Der Gültigkeitszeitraum wird mit der aktuellen Uhrzeit deines Geräts verglichen. Diese Prüfungen helfen bei der Fehlersuche in der PEM-Zertifikatssammlung. Der Vertrauensspeicher des Clients, der Hostname, der Verwendungszweck des Zertifikats, Sperrinformationen und weitere Regeln für den Zertifizierungspfad beeinflussen, ob eine Anwendung die Kette akzeptiert. Die Zertifikate bleiben in deinem Browser. [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html) beschreibt Zertifikatsprofile, und [OpenSSL verify](https://docs.openssl.org/master/man1/openssl-verify/) prüft mit einem ausdrücklich angegebenen Vertrauensspeicher.
