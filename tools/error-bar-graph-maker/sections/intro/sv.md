## Skapa ett diagram med felstaplar från mätdata

Klistra in en tabell från ett kalkylblad eller öppna en CSV- eller TSV-fil för att visa mätvärden med felstaplar. Använd upprepade mätningar för att beräkna gruppernas medelvärden och variation, eller ange värden och felavstånd som du redan har beräknat. Varje punkt visar det uppmätta eller beräknade mittvärdet. Linjen med tvärstreck i ändarna visar felintervallet.

## Formatera dina data

### Upprepade mätningar

Välj **Upprepade mätningar** och använd två kolumner. Den första innehåller ett gruppnamn eller numeriskt X-värde och den andra ett mätvärde. För att visa tre mätningar för grupp A anger du en rubrik som `Group,Measurement` och sedan `A,8`, `A,10` och `A,12` på varsin rad. Dessa mätningar ger medelvärdet 10 och stickprovsstandardavvikelsen 2.

### Värden med beräknade fel

Välj **Värden med fel** när du redan känner till mittvärdet och felstaplarnas storlek. En rad som `A,10,2` visar en punkt vid 10 med ändar vid 8 och 12. Med fyra kolumner ger `A,10,1,3` ändar vid 9 och 13. Ange felavstånden från mittvärdet i samma enhet som mätvärdet. Använd **Första raden innehåller kolumnnamn** för att ange om den första raden ska läsas som data eller hoppas över.

## Välj vad felstaplarna representerar

För upprepade mätningar beskriver **Stickprovsstandardavvikelse (SD)** hur mycket de enskilda mätvärdena varierar kring medelvärdet. **Medelvärdets standardfel (SEM)** uppskattar medelvärdets precision för oberoende mätningar. Verktyget beräknar SEM genom att dela stickprovsstandardavvikelsen med kvadratroten ur antalet mätningar. Om en grupp bara har en mätning visas punkten utan felstapel.

När du anger fel direkt kan du använda **Etikett för felstaplar** för att ange vad avstånden betyder i din analys, till exempel SD eller ett 95-procentigt konfidensintervall. Ange feldefinitionen och stickprovsstorleken i rapporten så att läsarna kan tolka intervallen.

## Ange etiketter och skala och exportera diagrammet

Använd **Kategorier** för grupper som kontrollgrupper eller behandlingar. Välj **Numeriska värden** för att placera tidpunkter, doser eller andra tal med deras faktiska avstånd på X-axeln. Ange axlarnas etiketter och enheter före exporten. Om du till exempel anger Time och min för X-axeln visas Time (min).

Välj **Ladda ner PNG** för att infoga diagrammet i en rapport eller presentation, eller **Ladda ner SVG** för att behålla markörer, axlar och text redigerbara. Import, beräkningar och export sker i din webbläsare.
