## Een brede tabel omzetten naar lang formaat

Maandelijkse verkooprapporten hebben vaak voor elke maand een eigen kolom. Veel grafieken, databases en analyseprogramma’s hebben één datumkolom en één waardekolom nodig. Bij het **opheffen van de draaitabel** worden de identificaties voor elke meting herhaald. Afzonderlijke records blijven behouden zonder ze op te tellen.

Plak een bereik uit Excel of Google Spreadsheets of open een CSV- of TSV-bestand in UTF-8. Gebruik een rij met voor elke kolom een unieke kop. Vink de kolommen aan die je wilt behouden, zoals product en winkel. Hernoem indien nodig de twee nieuwe kolommen. Het voorbeeld volgt eerst de oorspronkelijke rijvolgorde en daarna de oorspronkelijke kolomvolgorde.

## Voorbeeld met twee maanden

Behoud bij de kolomkoppen `Product,Jan,Feb` en de rij `Thee,12,9` de kolom Product en noem de nieuwe kolommen Maand en Verkoop. De uitvoerrijen zijn `Thee,Jan,12` en `Thee,Feb,9`. Tien producten en twaalf maandkolommen leveren **120 rijen** op als lege waarden worden meegenomen.

Laat **Lege waarden overslaan** uit om ontbrekende metingen te behouden. Als je dit inschakelt, worden lege cellen verwijderd maar blijft nul behouden. Importeer de gedownloade CSV als tekst in je spreadsheet voor identificaties met voorloopnullen. Bij het exporteren plaatst de tool een apostrof voor mogelijke formules.

## Wanneer moet ik transponeren of een draaitabel maken?

Gebruik de [CSV-transponeerder](../csv-transposer/) om de volledige rij- en kolomassen te verwisselen. Gebruik de [draaitabelgenerator](../pivot-table-generator/) om lange records per groep samen te vatten. Kopieer voor een Excel-werkmap eerst het bereik of [exporteer het werkblad naar CSV](../spreadsheet-data-export/).
