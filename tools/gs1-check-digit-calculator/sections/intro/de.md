## Fehlende Prüfziffer berechnen

Wählen Sie das Format der vollständigen Nummer. Fügen Sie pro Zeile eine Kennnummer mit führenden Nullen ein. Wählen Sie beispielsweise **GTIN-13 (EAN-13) / GLN** und geben Sie `400638133393` ein. Der Rechner ergänzt `1` zu `4006381333931`. Geben Sie die vollständige Nummer ein, um die letzte Ziffer zu prüfen.

Eine zwölfstellige Nummer kann eine vollständige UPC-A oder der Anfang einer EAN-13 sein. Das gewählte Format bestimmt die Berechnung. Prüfen Sie gemischte Formate getrennt.

## Welches GS1-Format passt?

- **GTIN-8 (EAN-8)**: 7 Ziffern und Prüfziffer. Für komprimierte UPC-E gelten andere Regeln.
- **GTIN-12 (UPC-A)**: 11 Ziffern und Prüfziffer.
- **GTIN-13 (EAN-13)** und **GLN**: 12 Ziffern und Prüfziffer. Eine GLN bezeichnet einen Beteiligten oder Standort.
- **GTIN-14**: 13 Ziffern und Prüfziffer, häufig für eine Produkteinheit wie einen Karton.
- **SSCC**: 17 Ziffern und Prüfziffer für eine logistische Einheit wie eine Palette. Den Datenbezeichner `(00)` weglassen.

## So funktioniert die GS1-Prüfziffer

Von der rechten Ziffer **vor** der Prüfziffer aus werden die Ziffern abwechselnd mit 3 und 1 multipliziert und die Ergebnisse addiert. Für `400638133393` beträgt die Summe 89. Mit 1 ergibt sich 90, das nächste Vielfache von zehn. Endet die Summe bereits auf null, ist die Prüfziffer 0.

Ein Fehler kann an jeder Stelle liegen. Vergleichen Sie die ganze Nummer mit der Quelle, bevor Sie sie ändern. Eine gültige Prüfziffer belegt weder die Vergabe durch GS1 noch die Zugehörigkeit zu einem Unternehmen.

Formatieren Sie beim Einfügen in eine Tabelle die Zielspalte als Text, damit führende Nullen und lange Nummern erhalten bleiben. Mit dem [Barcode-Generator](/de/tools/barcode-generator/) erstellen Sie einen Barcode; der [GS1-Barcode-Parser](/de/tools/gs1-barcode-parser/) trennt gescannte Felder.
