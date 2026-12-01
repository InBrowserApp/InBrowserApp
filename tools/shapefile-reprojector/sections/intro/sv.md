## Projicera om Shapefiler

Öppna ett eller flera ZIP-arkiv som innehåller Shapefiler eller välj .shp-, .dbf-, .shx- och .prj-filerna tillsammans. Filer som hör ihop måste ha samma namn före filändelsen. Lämna ”Källkoordinatsystem” tomt för att använda varje datamängds .prj-fil. Om .prj-filen saknas eller är felaktig anger du källkoordinatsystemet själv. Välj målkoordinatsystem och klicka på ”Projicera om datamängder”.

## Det här ändras i resultatet

Omprojiceringen ändrar X och Y, uppdaterar geometriindexet och skriver målkoordinatsystemet till en ny .prj-fil. Attributen i .dbf-filen, teckenkodningen från .cpg-filen och Z- och M-värdena behålls. Du kan välja en EPSG-kod, PROJ-sträng eller WKT-definition för ett horisontellt koordinatsystem som stöds.

## Använd det nedladdade ZIP-arkivet

Ladda ned en datamängd eller alla datamängder tillsammans som ZIP. Packa upp arkivet och öppna .shp-filen tillsammans med tillhörande filer i ditt GIS-program. Datamängder som har konverterats är fortfarande tillgängliga om en annan datamängd behöver ett annat källkoordinatsystem. Omprojicering och skapande av ZIP-arkiv sker i webbläsaren.
