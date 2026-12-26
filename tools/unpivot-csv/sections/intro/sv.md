## Omvandla en bred tabell till långt format

Månatliga försäljningsrapporter har ofta en kolumn för varje månad. Många diagram, databaser och analysverktyg behöver en enda datumkolumn och en enda värdekolumn. **Avpivotering** upprepar identifierarna för varje mätvärde. De enskilda posterna bevaras utan att summeras.

Klistra in ett område från Excel eller Google Kalkylark eller öppna en CSV- eller TSV-fil i UTF-8. Använd en rubrikrad med ett unikt namn för varje kolumn. Markera kolumnerna som ska behållas, till exempel produkt och butik. Byt vid behov namn på de två nya kolumnerna. Förhandsvisningen följer först den ursprungliga radordningen och sedan kolumnordningen.

## Exempel med två månader

För rubrikerna `Produkt,Jan,Feb` och raden `Te,12,9` behåller du Produkt och kallar de nya kolumnerna Månad och Försäljning. Resultatraderna är `Te,Jan,12` och `Te,Feb,9`. Tio produkter och tolv månadskolumner ger **120 rader** när tomma värden tas med.

Låt **Hoppa över tomma värden** vara avstängt för att bevara saknade mätvärden. När alternativet är på tas tomma celler bort, men noll behålls. För identifierare med inledande nollor bör du importera den nedladdade CSV-filen som text i kalkylarket. Vid export lägger verktyget en apostrof före möjliga formler.

## När ska jag i stället transponera eller pivotera?

Använd [CSV-transponeraren](../csv-transposer/) för att byta plats på hela rad- och kolumnaxlarna. Använd [pivottabellgeneratorn](../pivot-table-generator/) för att sammanfatta långa poster per grupp. För en Excel-arbetsbok kopierar du först området eller [exporterar kalkylbladet till CSV](../spreadsheet-data-export/).
