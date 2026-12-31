## Geburtstagskalender aus Ihren Kontakten erstellen

Exportieren Sie Ihr Adressbuch als **vCard-Datei (.vcf)**. Öffnen Sie die Datei hier und prüfen Sie die nach Datum sortierten Geburtstage. Entfernen Sie die Häkchen bei den Kontakten, die Sie auslassen möchten, und laden Sie die ICS-Datei herunter. Für jeden ausgewählten Kontakt entsteht ein jährlich wiederkehrender Ganztagstermin. Ihre Zeit bleibt dabei als frei markiert.

Hat Alex beispielsweise am 5. März Geburtstag, erscheint der Termin jedes Jahr am 5. März. Der Kalender übernimmt nur den Anzeigenamen sowie Tag und Monat der Geburt. Geburtsjahr, Alter, Telefonnummern, E-Mail-Adressen und Notizen bleiben außen vor.

## Welche Geburtstage werden erkannt?

Das Tool liest bei jedem Kontakt das erste Feld **BDAY**. Es erkennt Datumsangaben wie `1990-03-05` und `19900305` sowie Angaben ohne Jahreszahl wie `--0305` oder `--03-05`. Fehlt der Anzeigename, verwendet es Vor- und Nachnamen. Kontakte ohne Namen oder ohne lesbares Geburtsdatum werden übersprungen. Doppelte Kontaktkarten bleiben getrennt.

Die Terminserie beginnt im laufenden Kalenderjahr. Für den 29. Februar startet sie im ersten Schaltjahr ab diesem Jahr und wiederholt sich nur in Schaltjahren. Der Geburtstag wird weder auf den 28. Februar noch auf den 1. März verschoben.

## Geburtstage in Ihren Kalender importieren

Importieren Sie die heruntergeladene Datei in Google Kalender, Apple Kalender oder Outlook. Mit einem eigenen Geburtstagskalender lässt sich die Liste später leichter ersetzen. Ein erneuter Import kann zu doppelten Einträgen führen. Ob Sie Benachrichtigungen erhalten, hängt von Ihren Kalendereinstellungen ab.

Die Datei enthält den Stand zum Zeitpunkt der Erstellung. Spätere Änderungen an Ihren Kontakten werden nicht in den Kalender übernommen. Sie können die Datei im [Betrachter für ICS-Kalenderdateien](../ics-calendar-viewer/) prüfen oder vor der Umwandlung [VCF-Dateien zusammenführen](../vcf-merger/).
