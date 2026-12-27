## Je leesjaar in boeken

Kies op de [exportpagina van Goodreads](https://www.goodreads.com/review/import) **Export Library**. Sla `goodreads_library_export.csv` op zodra de download klaar is en open het bestand hier. Gebruik het oorspronkelijke bestand zodat een spreadsheetprogramma de datums niet verandert. Je recensies en privénotities blijven in je browser.

Vergelijk het aantal boeken per jaar en kies een jaar om alle twaalf maanden te zien, ook maanden zonder uitgelezen boeken. Kopieer de samenvatting voor een leesdagboek of gebruik de [leesplancalculator](/nl/tools/reading-plan-calculator/) om je volgende boek te plannen.

## Welke boeken tellen mee?

Elke rij met `read` in `Exclusive Shelf` telt eenmaal, ook als `Read Count` hoger is. De export bevat geen afzonderlijke datum voor elke herlezing. Een boek met een ontbrekende of ongeldige `Date Read` telt mee in het totaal en staat onder **Geen einddatum**. De datum waarop je een boek aan je bibliotheek toevoegde kan jaren eerder liggen en wordt nooit als vervanging gebruikt.

Als je bijvoorbeeld in januari twee boeken uitlas en een derde geen datum heeft, is het totaal drie. Januari toont er twee. Controleer de datums in de [CSV-editor](/nl/tools/csv-editor/) als een jaar onvolledig lijkt.

## Hoe pagina’s, beoordelingen en auteurs worden geteld

Het paginatotaal telt positieve gehele getallen uit `Number of Pages` op. Als de drie boeken 240, 310 en een onbekend aantal pagina’s hebben, is het totaal **550 pagina’s uit twee boeken**. Het gemiddelde gebruikt `My Rating` van 1 tot 5. Beoordelingen van 5, 4 en 0 geven **4,5 van 5**, omdat nul betekent dat het boek niet is beoordeeld.

De auteurslijst toont maximaal vijf namen uit `Author`, gerangschikt op gelezen boeken. Verschillende schrijfwijzen tellen afzonderlijk. Coauteurs die alleen in `Additional Authors` staan, worden uitgesloten.
