## Hur skapar jag ett fioldiagram från ett kalkylblad?

Lägg varje grupp i en egen kolumn. Du kan till exempel jämföra leveranstider för tre rutter, alla mätta i minuter. Observationerna på samma rad behöver inte höra ihop. Lämna återstående celler tomma för mindre stickprov och behåll avgränsarna. En nolla räknas som en observation.

Klistra in kolumnerna och markera alternativet för gruppnamn om du har tagit med en rubrikrad. Använd decimaltecknet för sidans språk, alltså komma på svenska. För en kommaseparerad CSV-fil väljer du ”Komma” manuellt. Använd tabb eller semikolon mellan kolumnerna när talen innehåller decimalkomma.

## Hur tolkar jag formen på fiolen?

De båda sidorna är spegelbilder av samma utjämnade täthetsskattning. Bredare partier visar var många värden ligger nära varandra. Alla grupper har samma lodräta skala. Varje kurva skalas separat så att alla får samma maximala bredd. Jämför därför stickprovsstorlekarna med hjälp av talen under grupperna.

Den vita punkten visar medianen. Den mörka stapeln sträcker sig från första till tredje kvartilen. Precis som i ett [lådagram](../box-plot-maker/) beräknas kvartilerna genom linjär interpolation mellan de sorterade observationerna. För värdena 1, 2, 3 och 4 är medianen 2,5. Första kvartilen är 1,75 och tredje kvartilen är 3,25.

## Hur mycket utjämning ska jag använda?

Diagrammet använder en gaussisk kärna för varje observation. Som standard används Scotts regel för varje grupp. Bandbredden är stickprovets standardavvikelse i kolumnen dividerad med femte roten ur antalet observationer i samma kolumn. Kurvorna slutar vid det lägsta och det högsta observerade värdet.

Halvera bandbredden för att se fler detaljer eller dubblera den för att jämna ut små ojämnheter. En topp som försvinner vid en liten ändring kan bero på utjämningen. Visa de enskilda observationerna för att granska små stickprov. Om alla värden i en grupp är lika visas bara en markör.
