## Telefonnummern aus Text extrahieren

Füge Kontaktdaten, Besprechungsnotizen oder E-Mail-Signaturen in **Ausgangstext** ein. Standardmäßig sucht das Werkzeug internationale Nummern mit `+`. Für nationale Nummern wähle das zugehörige Land oder die Region. Internationale Nummern mit Ländervorwahl funktionieren auch bei gewählter Region.

Wähle beispielsweise Vereinigtes Königreich, um `020 7946 0958` zu erkennen. Daraus wird `+442079460958`, dasselbe Ergebnis wie bei `+44 20 7946 0958`. Enthält die Liste nationale Nummern mehrerer Länder, verarbeite jede Gruppe getrennt oder ergänze zuerst die richtigen internationalen Vorwahlen.

## Welche Nummern bleiben erhalten?

Die Ergebnisse folgen der Quellreihenfolge. Leerzeichen, Klammern und Bindestriche werden entfernt. Bei aktiviertem **Duplikate entfernen** erscheint nur das erste Vorkommen jeder normalisierten Nummer. Erkannte Durchwahlen bleiben getrennt. Beispielsweise wird `+1 202-555-0148 ext. 23` zu `+12025550148 ext. 23`.

Verwende eine Nummer pro Zeile oder trenne Einträge mit Kommas, Semikolons oder Tabulatoren. Kennzeichne Durchwahlen ausdrücklich mit `ext.` oder `x`. Kurzwahlen und ungewöhnliche Formate können übersehen werden. Manche IDs ähneln Telefonnummern. Ein Treffer bestätigt weder eine aktive Leitung noch deren Inhaber.

## Liste kopieren oder speichern

Prüfe die Ergebnisse vor dem Kopieren oder Herunterladen als UTF-8-Textdatei. Formatiere beim Einfügen in eine Tabelle die Zielspalte zuerst als Text, damit das führende `+` erhalten bleibt. Die Verarbeitung bleibt im Browser. Füge höchstens 50.000 Zeichen auf einmal ein.

Für E-Mail-Adressen im selben Text nutze den [E-Mail-Extraktor](../email-extractor/). Um persönliche Daten vor dem Teilen zu verbergen, nutze [Sensiblen Text schwärzen](../text-redactor/).
