## Excel-bladen in aparte bestanden splitsen

Kies een lokale `.xlsx`-werkmap. Controleer de bladnamen en gebruikte bereiken en selecteer de gewenste tabbladen. Eén geselecteerd tabblad wordt als één XLSX-bestand gedownload. Meerdere tabbladen worden één ZIP met een aparte werkmap per blad. Als je bijvoorbeeld January en February selecteert, krijg je `January.xlsx` en `February.xlsx`.

Elk bestand heeft één zichtbaar werkblad met de oorspronkelijke tabbladnaam. De tool past bestandsnamen aan die gereserveerde tekens bevatten of anders zouden samenvallen. Je oorspronkelijke werkmap blijft ongewijzigd op je apparaat.

## Wat gebeurt er met formules?

Elke nieuwe werkmap bevat de opgeslagen celwaarden. Een formule die naar een ander tabblad verwijst behoudt het laatst opgeslagen resultaat, zodat je een samenvatting kunt delen zonder het bronblad. De formule zelf wordt verwijderd. De browser berekent de werkmap niet opnieuw. Ontbreken resultaten, dan blijven die cellen leeg. Bereken en sla de werkmap opnieuw op in Excel voordat je splitst als de waarden moeten worden bijgewerkt.

## Wat controleer je vóór het delen?

Aanvankelijk zijn alleen zichtbare werkbladen geselecteerd. Een verborgen of zeer verborgen blad wordt zichtbaar als je het exporteert. **Verborgen rijen en kolommen worden meegenomen.** Controleer de geëxporteerde gegevens, inclusief opgeslagen resultaten van andere bladen, voordat je ze verstuurt.

Tekst, getallen, datums, gangbare getalnotaties en samengevoegde cellen blijven behouden. Kleuren, lettertypen, grafieken, afbeeldingen, opmerkingen, links en werkmapinstellingen worden weggelaten. Deze tool accepteert niet-versleutelde XLSX-werkmappen. Gebruik voor een ouder bestand eerst [XLS naar XLSX](../xls-to-xlsx-converter/).

Gebruik de [spreadsheetgegevensexporteur](../spreadsheet-data-export/) om één CSV per blad te exporteren. Gebruik de [CSV-splitser](../csv-splitter/) om één tabel op aantal rijen of grootte te verdelen.
