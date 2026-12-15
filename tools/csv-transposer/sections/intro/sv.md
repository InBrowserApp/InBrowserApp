## Så transponerar du en CSV-fil eller ett kalkylark

När du öppnar en CSV- eller TSV-fil transponeras tabellen direkt. Du kan också klistra in celler som du har kopierat från Excel eller Google Kalkylark och välja **Transponera tabell**. Den första raden blir den första kolumnen. En lista i en enda kolumn blir en enda rad. Värdena behåller sin ordning och originalfilen stannar på din enhet.

Den här försäljningsrapporten har tre rader och fyra kolumner.

```csv
Produkt,januari,februari,mars
Te,18,21,16
Kaffe,24,19,25
```

Efter transponeringen har varje månad en egen rad. Tabellen har nu fyra rader och tre kolumner.

```csv
Produkt,Te,Kaffe
januari,18,24
februari,21,19
mars,16,25
```

## Vad händer med rubriker, citattecken och saknade celler?

Alla celler på samma rad hamnar i samma kolumn, även rubriker och värden som förekommer flera gånger. Om ett fält står inom citattecken bevaras avgränsare och radbrytningar i samma cell. Två dubbla citattecken i följd i fältet läses som ett enda citattecken. Kortare rader fylls ut med tomma celler till höger så att de blir lika långa som den längsta raden. Tabellen får innehålla högst en miljon celler, inklusive de tomma cellerna.

Om förhandsgranskningen visar fel antal kolumner kan du välja avgränsare själv. Du kan välja mellan komma, tabb, semikolon och lodstreck. Välj **Tabb** för ett cellområde som du har kopierat från ett kalkylark. Du kan öppna filer i UTF-8 eller i UTF-16 med en byteordningsmarkör (BOM). Använd [CSV-redigerare](/sv/tools/csv-editor/) om du först vill filtrera rader eller flytta enskilda kolumner.

## Kopiera tabellen eller ladda ner en fil

När du väljer **Kopiera tabell** skiljs cellerna i urklipp åt med tabbar så att du kan klistra in dem i ett kalkylark. Vid kopieringen läggs en apostrof till före koder som `00123` och värden som börjar med `=`, `+`, `-` eller `@`. Då behandlar kalkylprogrammet värdena som text.

Ladda ner filen med avgränsare för att behålla de ursprungliga fältvärdena, inklusive inledande nollor. När du öppnar filen kan kalkylprogrammet tolka vissa värden som datum, tal eller formler. Importera data från källor du inte litar på som text. Om du vill skapa en Excel-arbetsbok öppnar du den nedladdade filen i [CSV / TSV till XLSX-konverterare](/sv/tools/csv-to-xlsx-converter/).
