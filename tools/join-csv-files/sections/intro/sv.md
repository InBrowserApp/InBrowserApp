## Så sammanfogar du två CSV-filer efter kolumn

Öppna båda CSV-filerna och välj matchningskolumn i varje fil. Rubrikerna kan skilja sig åt, till exempel `SKU` i en prislista och `Product code` i en lagerexport. Lägg kolumnrubrikerna på den första ifyllda raden i båda filerna. Välj **Sammanfoga filerna** för att kombinera raderna.

Värdena i de valda kolumnerna måste stämma överens exakt. Till exempel är `0012` och `12` olika nycklar. Tomma nycklar matchas inte. Prova exempeldata för priser och lager för att se en produkt med en matchande lagerrad, en produkt utan lagerrad och lager för en produkt som saknas i prislistan.

## Hitta matchande och saknade rader

Vyn **Matchade** visar rader som har sammanfogats. **Bara i första filen** och **Bara i andra filen** visar rader som saknar matchning i den andra filen. **Alla rader** visar både rader med och utan matchning. Nedladdningen innehåller alla rader i den valda vyn, även om förhandsgranskningen bara visar de första.

Rapporten slår ihop matchningskolumnerna till en nyckelkolumn och lägger till en matchningsstatus. Övriga kolumner från båda filerna följer med och upprepade rubriker får olika namn. Om samma nyckel förekommer flera gånger får varje matchande par en egen rad. En prisrad och två lagerrader med samma artikelnummer ger till exempel två sammanfogade rader.

## Öppna CSV-filen i ett kalkylprogram

Du laddar ner en UTF-8-kodad CSV-fil som du kan importera i Excel, Google Kalkylark eller LibreOffice. Importera kolumner med identifierare som text om du vill behålla inledande nollor. Båda filerna bearbetas i webbläsaren.
