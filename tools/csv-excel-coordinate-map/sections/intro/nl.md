## CSV- en Excel-coördinaten op de kaart zetten

Open een CSV-, XLSX- of XLS-bestand. Zet de kolomkoppen op de eerste ingevulde rij en gebruik aparte kolommen voor breedtegraad en lengtegraad. Als je Excel-bestand meerdere werkbladen heeft, kies je het gewenste werkblad. De tool herkent kolomkoppen zoals `latitude` en `longitude`. Gebruik je andere koppen, kies dan zelf de kolommen. Selecteer een labelkolom om een naam te zien wanneer je een punt bekijkt. Als een CSV-bestand niet opent, sla het dan in je spreadsheetprogramma op als CSV UTF-8 en probeer het opnieuw.

## Welke coördinaten kan ik op de kaart zetten?

Gebruik WGS 84-breedte- en lengtegraden in decimale graden. Voor New York zijn dat bijvoorbeeld breedtegraad `40.7128` en lengtegraad `-74.0060`. De breedtegraad loopt van −90 tot 90 en de lengtegraad van −180 tot 180. Gebruikt je tabel X en Y, wijs dan X toe aan lengtegraad en Y aan breedtegraad. Rijen met ontbrekende of ongeldige coördinaten tellen mee onder Overgeslagen rijen. Zet adressen of oost- en noordwaarden uit een geprojecteerd coördinatenstelsel eerst om.

## Wat wordt er in het GeoJSON-bestand opgeslagen?

Download de punten op de kaart als een GeoJSON-FeatureCollection. De volgorde van de coördinaten is lengtegraad, breedtegraad. Elk geëxporteerd punt bevat de waarden uit de oorspronkelijke rij als eigenschappen. Open het bestand in een GIS of een andere GeoJSON-viewer. De kaart en de bestandsverwerking werken in je browser.
