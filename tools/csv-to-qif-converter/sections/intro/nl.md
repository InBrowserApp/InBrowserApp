## Een bankafschrift omzetten naar QIF

Open een CSV- of TSV-export voor één rekening en één valuta. Staat er een titel boven de tabel, kies dan de rij met kolomnamen. Koppel datum, begunstigde en bedrag. Koppel bij aparte debet- en creditkolommen de afschrijvingen aan geld uit en de bijschrijvingen aan geld in.

Vergelijk de totalen met je afschrift. Een aankoop moet negatief zijn en een bijschrijving positief. Geeft je bank kaartaankopen als positieve bedragen weer, keer dan de tekens van de enkele bedragkolom om. Kies bij `1,234` expliciet het decimaalteken en controleer of de voorvertoning het gehele getal 1234 of het decimale getal 1.234 toont.

## Kies invoer- en uitvoerdatum apart

In een CSV met de dag eerst betekent `03/04/2026` 3 april. Kies je maand eerst voor de QIF-uitvoer, dan wordt de datum `D04/03/2026`. Kies dezelfde datumvolgorde in het ontvangende programma. Controleer de eerste regel voordat je het hele bestand importeert.

Bij een betaling van 48.25 geeft `T-48.25` het bedrag met teken aan. De regels `P`, `M` en `L` bevatten de begunstigde, notitie en categorie. Elke transactie eindigt met `^`. Regeleinden binnen velden worden spaties. Een dubbele punt kan categorie en subcategorie scheiden, zoals in `Food:Groceries`.

## Wat kan ik importeren?

De download is een UTF-8-bestand in Quicken Interchange Format voor een bankrekening, creditcard of contantgeldrekening. Kies de bijpassende rekening en valuta in je programma. Ondersteuning verschilt per programma en versie. Controleer op dubbele transacties voordat je dezelfde datums opnieuw importeert.

Gebruik maximaal 50.000 gegevensrijen en 8 MiB. Elke rij staat voor één transactie. Beleggingstransacties, overboekingen tussen rekeningen en gesplitste categorieën vallen buiten deze converter. Herstel rijen met de [CSV-editor](/nl/tools/csv-editor/). Heeft je programma rekeninggegevens en een valutacode nodig, probeer dan [CSV naar OFX](/nl/tools/csv-to-ofx-converter/). Gebruik [QIF naar CSV](/nl/tools/qif-to-csv-converter/) om een bestaand QIF-bestand te bekijken.
