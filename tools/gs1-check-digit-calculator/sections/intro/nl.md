## Een ontbrekend controlecijfer berekenen

Kies het formaat van het volledige nummer. Plak één identificatienummer per regel, inclusief voorloopnullen. Kies bijvoorbeeld **GTIN-13 (EAN-13) / GLN** en voer `400638133393` in. De calculator voegt `1` toe en geeft `4006381333931`. Voer het volledige nummer in om het laatste cijfer te controleren.

Een nummer van 12 cijfers kan een volledige UPC-A zijn of de eerste 12 cijfers van een EAN-13. Het gekozen formaat bepaalt de bewerking. Controleer gemengde formaten afzonderlijk.

## Welk GS1-formaat kies ik?

- **GTIN-8 (EAN-8)**: 7 cijfers en een controlecijfer. Voor een gecomprimeerde UPC-E gelden andere regels.
- **GTIN-12 (UPC-A)**: 11 cijfers en een controlecijfer.
- **GTIN-13 (EAN-13)** en **GLN**: 12 cijfers en een controlecijfer. Een GLN identificeert een partij of locatie.
- **GTIN-14**: 13 cijfers en een controlecijfer, vaak voor een doos producten.
- **SSCC**: 17 cijfers en een controlecijfer voor een logistieke eenheid zoals een pallet. Laat de applicatie-identificatie `(00)` weg.

## Zo werkt het GS1-controlecijfer

Vermenigvuldig vanaf het meest rechtse cijfer **vóór** het controlecijfer afwisselend met 3 en 1 en tel de uitkomsten op. Voor `400638133393` is de som 89. Met 1 erbij wordt dat 90, het volgende veelvoud van tien. Eindigt de som al op nul, dan is het controlecijfer 0.

Een fout kan op elke positie zitten. Vergelijk het hele nummer met de bron voordat u het wijzigt. Een geldig controlecijfer bewijst niet dat GS1 het nummer heeft uitgegeven of dat het bij een bepaald bedrijf hoort.

Maak de doelkolom in een spreadsheet op als tekst om voorloopnullen en lange nummers te behouden. Gebruik de [barcodegenerator](/nl/tools/barcode-generator/) om een barcode te maken of de [GS1-barcodeparser](/nl/tools/gs1-barcode-parser/) om gescande velden te scheiden.
