## Excel-werkbladen combineren

Open een XLSX-werkmap en kies de bladen die u wilt toevoegen. Controleer het aantal rijen en de eerste gegevensrij van elk geselecteerd blad. Schakel de namen van bronbladen in als u de herkomst van elke rij wilt kunnen nagaan en download de gecombineerde werkmap.

De rijen volgen de oorspronkelijke volgorde van de bladen. Dubbele records blijven behouden. Gebruik [Excel-bestanden samenvoegen](../merge-excel-files/) om eerst afzonderlijke bestanden te combineren. Gebruik [Excel-werkmap splitsen](../excel-workbook-splitter/) om een werkmap in afzonderlijke bestanden te splitsen.

## Wat gebeurt er als de kolommen verschillen?

De eerste niet-lege rij van elk blad levert de kopteksten. Als januari `ID, Item, Units` heeft en februari `Item, ID, Region`, bevat het resultaat `ID, Item, Units, Region`. De ID’s van februari komen onder die van januari en ontbrekende velden blijven leeg. De optionele kolom `source_sheet` geeft het oorspronkelijke blad aan. Een achtervoegsel voorkomt naamconflicten.

Gebruik één tabel per blad met unieke tekstkoppen. Spaties aan het begin en einde worden genegeerd, maar `SKU` en `sku` zijn verschillende kolommen. Verwijder titelrijen, maak samengevoegde cellen los en geef naamloze kolommen een naam. Lege rijen worden overgeslagen. Deselecteer overzichtsbladen om te voorkomen dat totalen als records worden opgenomen.

## Wat staat er in de download?

Het nieuwe XLSX-bestand bevat waarden en getalnotaties. Formules worden vervangen door hun laatst opgeslagen resultaten. Bereken het bestand eerst opnieuw en sla het op in Excel als resultaten ontbreken of verouderd zijn. Grafieken, stijlen, opmerkingen en links worden weggelaten.

Verborgen bladen worden uitgesloten. **Verborgen rijen en kolommen op geselecteerde bladen worden zichtbaar.** Controleer het resultaat voordat u het deelt. De werkmap wordt lokaal in uw browser verwerkt.
