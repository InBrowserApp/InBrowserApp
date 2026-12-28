## So exportierst du Daten aus Apple Health als CSV

1. Öffne auf dem iPhone die App Health, tippe auf dein Profilbild oder deine Initialen und wähle **Alle Gesundheitsdaten exportieren**. Speichere die ZIP-Datei.
2. Entpacke das Archiv und wähle im entpackten Ordner `export.xml` aus. Du brauchst weder `export_cda.xml` noch die Routendateien.
3. Prüfe die Vorschau und lade alle Datentypen oder nur einen wie Schritte (`StepCount`) oder Herzfrequenz (`HeartRate`) als CSV herunter. Lass den Tab bei großen Exporten während des Einlesens geöffnet.

## Was steht in einer Zeile?

Jedes `Record`-Element direkt unter dem Wurzelelement ergibt eine Zeile. Sie enthält den vollständigen HealthKit-Typ, Wert, Einheit, Beginn und Ende sowie, falls vorhanden, Erstellungszeit, Name und Version der Quelle. Der ursprüngliche UTC-Versatz bleibt erhalten. Ein Eintrag vom Typ `HKQuantityTypeIdentifierStepCount` mit dem Wert `240` und der Einheit `count` steht für 240 Schritte im erfassten Zeitraum. Kategorien wie Schlafphasen können Textwerte ohne Einheit enthalten.

Die CSV gruppiert die Einträge nach Typ und behält innerhalb jeder Gruppe die ursprüngliche Reihenfolge bei. Verschachtelte Metadaten, Trainingsübersichten, Aktivitätsringe, Routen, klinische Dokumente und das persönliche Profil entfallen. Bewahre die Datei vor fremdem Zugriff geschützt auf.

## Warum kann die Schrittzahl von Health abweichen?

iPhone und Apple Watch können denselben Spaziergang aufzeichnen. Beide Einträge bleiben erhalten. Keine Quelle erhält Vorrang. Filtere vor dem Summieren nach Quelle und prüfe die Zeiträume auf Überschneidungen.

Die UTF-8-Datei verwendet Kommas als Trennzeichen. Zellen, die wie Tabellenformeln aussehen, erhalten einen vorangestellten Apostroph. Importiere Datumsspalten als Text, um den UTC-Versatz beizubehalten. Kleine Auszüge lassen sich im [CSV-Editor](/de/tools/csv-editor/) bearbeiten oder [in eine Excel-Arbeitsmappe umwandeln](/de/tools/csv-to-xlsx-converter/).
