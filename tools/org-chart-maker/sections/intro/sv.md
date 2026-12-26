## Skapa ett organisationsschema från Excel eller Google Kalkylark

Ordna tre kolumner i följande ordning – **namn**, **chef** och **befattning**. Befattningen är valfri. Kopiera cellerna utan kolumnrubriker och klistra in dem i stället för exemplet. Schemat uppdateras i webbläsaren. Du kan också skriva in kommaseparerade rader. Verktyget behandlar namnen lokalt.

Börja till exempel med `Alex,,Direktör`. Det tomma fältet i mitten placerar Alex högst upp. Lägg till `Sam,Alex,Försäljningschef` på en ny rad och sedan `Kim,Sam,Kundansvarig` på nästa. Kim rapporterar till Sam och Sam rapporterar till Alex. Om ett CSV-fält innehåller ett kommatecken sätter du dubbla citattecken runt fältet som i `"Lee, Sam",Alex,Försäljning`.

## Ange vem varje person rapporterar till

Varje chef behöver en egen rad. Chefens namn måste skrivas exakt likadant överallt, även när det gäller stora och små bokstäver. Du kan ange cheferna efter deras medarbetare. Personer som rapporterar till samma chef visas i den ordning du anger dem.

Om två personer har samma namn kan du lägga till ett efternamn eller ett anställningsnummer för att skilja dem åt. Använd samma beteckning överallt där personen anges som chef. Lämna fältet för chef tomt på exakt en rad. Ett schema med en person högst upp kan inte innehålla cirkulära rapporteringsvägar eller visa två chefer för samma person.

## Välj PNG eller SVG

Välj PNG för en presentationsbild eller ett meddelande. SVG behåller skärpan vid förstoring och passar bra när du ska skriva ut ett brett schema. Välj **Verklig storlek** för att läsa liten text. I båda formaten får du med hela schemat, även grenar som ligger utanför den synliga delen av förhandsgranskningen.

Använd [CSV-redigerare](/sv/tools/csv-editor/) för att förbereda personallistan. Om du vill visa att en person rapporterar till flera chefer kan du använda [Mermaid-förhandsgranskare](/sv/tools/mermaid-previewer/).
