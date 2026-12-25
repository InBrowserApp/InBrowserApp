## VCF-Datei in einzelne Kontakte aufteilen

Eine Telefon- oder E-Mail-App kann ein ganzes Adressbuch als VCF-Datei exportieren. Importiert eine andere App nur die erste Person, teile den Export vorher auf. Wähle die Datei, lasse **Kontakte pro Datei** auf 1 und wähle **VCF aufteilen**. Lade eine nummerierte Datei für einen Kontakt herunter oder entpacke das ZIP für alle Dateien.

## Kleinere Gruppen für den Import erstellen

Passe die Kontaktzahl pro Datei an das Importlimit der Ziel-App an. Bei **105 Kontakten** und einer Gruppengröße von **50** enthalten die Dateien Kontakte 1–50, 51–100 und 101–105 in ursprünglicher Reihenfolge. Die Dateinummern beziehen sich auf die Exportreihenfolge, die von der Reihenfolge in deiner Kontakte-App abweichen kann.

## Was passiert mit Fotos und Telefonnummern?

Der Teiler erhält vollständige vCard-Datensätze einschließlich mehrerer Telefonnummern, eingebetteter Fotos und eigener Felder. Wiederholte Kontakte bleiben erhalten. Um identische Kopien zu entfernen oder Dateien wieder zu verbinden, nutze [VCF-Dateien zusammenführen](/de/tools/vcf-merger/). Für eine Tabellenansicht nutze den [vCard-zu-CSV-Konverter](/de/tools/vcard-csv-converter/).

Die Datei muss vollständige vCards der Version 2.1, 3.0 oder 4.0 enthalten. Jede Karte beginnt mit `BEGIN:VCARD` und endet mit `END:VCARD`. Endet der Export mitten in einer Karte, exportiere das Adressbuch erneut. Die Verarbeitung bleibt im Browser. Heruntergeladene Dateien enthalten persönliche Daten; teile nur die gewünschten Karten.
