## PGP- oder GPG-Dateisignatur prüfen

Wähle die heruntergeladene Datei und dann ihre **Getrennte Signatur**. Signaturdateien enden häufig auf `.asc`, `.sig` oder `.gpg`. Wähle unter **Öffentlicher Schlüssel** die öffentliche Schlüsseldatei des Herausgebers oder füge deren ASCII-armierten Text ein. Wähle **Signatur prüfen**. Der Browser verarbeitet alle drei Eingaben lokal.

## Die passende Signatur zur Datei finden

Eine getrennte Signatur ist eine separate OpenPGP-Datei, etwa `release.tar.gz.asc` neben `release.tar.gz`. Wähle für beide Dateien dieselbe Version und Plattform. Der entsprechende GnuPG-Befehl lautet `gpg --verify release.tar.gz.asc release.tar.gz`. Textmodus-Signaturen normalisieren bei der Prüfung die Zeilenenden. Verwende den ursprünglichen Download wie bereitgestellt.

## Unterzeichner und Fingerabdruck des öffentlichen Schlüssels prüfen

Eine gültige Signatur passt zur Datei und zu einem bereitgestellten öffentlichen Schlüssel. Vergleiche den Fingerabdruck des öffentlichen Schlüssels mit einem über eine vertrauenswürdige Quelle veröffentlichten Fingerabdruck. Fehlt ein passender öffentlicher Schlüssel, beschaffe den Schlüssel, mit dem diese Version signiert wurde. Schlägt die Prüfung mit dem erwarteten Schlüssel fehl, prüfe, ob Download und getrennte Signatur zusammengehören.
