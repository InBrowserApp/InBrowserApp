## Hyperlinks uit Excel halen

Kies een niet-versleuteld `.xlsx`- of `.xlsm`-bestand tot 32 MiB. Selecteer een werkblad of zoek op bestemming, celadres of linktekst. Kopieer één bestemming, alle treffers één per regel of download een CSV met werkblad, cel, bestemming en tekst. Herhaalde links behouden hun oorspronkelijke locaties.

Een productcatalogus kan bijvoorbeeld **Handleiding** tonen in cel B7 terwijl de bestemming `https://example.org/manual.pdf` is. Alleen zichtbare tekst exporteren verliest dat adres. Een interne link zoals `#Prices!A1` verwijst naar een cel in dezelfde werkmap.

## Welke links zijn inbegrepen?

De tool leest ingevoegde cellinks en directe formules zoals `=HYPERLINK("https://example.org","Guide")` met een bestemming tussen aanhalingstekens. Een gekoppeld bereik verschijnt één keer met de tekst van de eerste cel. Opgeslagen waarden kunnen afwijken van de opmaak in Excel. Relatieve paden blijven relatief.

Formules die een bestemming uit andere cellen opbouwen worden niet geëvalueerd. Bekijk ze in de [Excel-formule-extractor](../excel-formula-extractor/). Links op afbeeldingen en vormen zijn uitgesloten. Plak cellen met gewone tekstadressen in de [URL-extractor](../url-extractor/).

De verwerking gebeurt in je browser. Controleer bestemmingen vóór gebruik. Om te voorkomen dat een spreadsheet tekst als formule leest, kan de CSV-export een apostrof toevoegen aan het begin van een veld of na een scheidingsteken in een adres. Kopieer de bestemming voor het oorspronkelijke adres.
