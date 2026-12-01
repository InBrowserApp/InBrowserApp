## Datei im age-Format verschlüsseln

Öffne **Verschlüsseln** und wähle eine Datei. Wähle **Passphrase**, um sie mit einer merkbaren Passphrase zu schützen, oder verwende **Öffentliche Empfängerschlüssel** für Personen mit einem age-Schlüssel. Gib pro Zeile einen Empfänger ein oder wähle eine Empfängerdatei. Jeder aufgeführte Empfänger kann die entstandene `.age`-Datei mit seinem eigenen privaten Schlüssel entschlüsseln. Wähle danach **Datei herunterladen**.

## age-Datei im Browser entschlüsseln

Öffne **Entschlüsseln** und wähle eine binäre oder ASCII-armierte age-Datei. Gib die ursprüngliche Passphrase ein oder wähle **Privater Schlüssel** und gib den Schlüssel ein bzw. wähle seine Identitätsdatei. Der Browser prüft die verschlüsselte Datei, bevor er das Ergebnis bereitstellt. Da age den Dateiinhalt speichert, wird der entschlüsselte Dateiname anhand des ausgewählten Namens vorgeschlagen.

## Dieselben Dateien mit der age-Befehlszeile verwenden

Das Werkzeug unterstützt native öffentliche `age1`- und hybride `age1pq1`-Schlüssel sowie ihre privaten Gegenstücke. Beispielsweise erstellt `age -p -o report.pdf.age report.pdf` eine passphraseverschlüsselte Datei, und `age -d -i key.txt -o report.pdf report.pdf.age` öffnet eine für Empfänger verschlüsselte Datei. Für Passphrase-Dateien mit einem Arbeitsfaktor über 18 ist die age-Befehlszeile erforderlich. Der Browser verarbeitet Datei und Zugangsdaten lokal.
