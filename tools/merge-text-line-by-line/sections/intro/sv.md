## Kombinera två kolumner rad för rad

Klistra in en lista i varje kolumn, i samma ordning. Den första raden i den ena listan kopplas ihop med den första i den andra, den andra med den andra och så vidare. Du kan para ihop namn med e-postadresser, förena för- och efternamn eller lägga till etiketter till produktkoder utan en kalkylbladsformel.

Klistra till exempel in dessa produktkoder och etiketter i varsin kolumn. Välj **Anpassad** och ange `-` med ett blanksteg på vardera sidan om bindestrecket.

| Första kolumnen | Andra kolumnen | Kombinerad text |
| --------------- | -------------- | --------------- |
| A01             | Blue           | A01 - Blue      |
| A02             |                | A02 -           |
| A03             | Red            | A03 - Red       |

Den tomma raden gör att `Red` fortfarande paras ihop med `A03`. Även det andra resultatet slutar med avgränsaren, inklusive det sista blanksteget.

## Vad händer om listorna har olika längd?

Den längsta listan avgör antalet rader i resultatet. Saknade poster lämnas tomma och avgränsaren finns kvar på varje rad. En ensam radbrytning i slutet av en kolumn avslutar den sista raden. Varje ytterligare radbrytning lägger till en tom rad. Blanksteg och dubbletter bevaras.

Välj **Tabb** för att klistra in i två kalkylbladskolumner, **Blanksteg** för namn eller **Ingen** för att sammanfoga kodfragment direkt. Använd **Byt plats på kolumnerna** för att vända ordningen. Kopiera resultatet eller ladda ner en UTF-8-textfil. Värdena är ren text; kontrollera data från opålitliga källor innan du klistrar in dem i ett kalkylblad som utvärderar formler.

## När raderna har olika ordning

Om listorna är sorterade på olika sätt kan du [slå ihop CSV-filer med hjälp av en gemensam kolumn](../join-csv-files/), till exempel ett produkt-ID. För att para ihop varje objekt med alla möjliga alternativ kan du använda [generatorn för listkombinationer](../list-combination-generator/). För att lägga hela dokument efter varandra kan du [slå ihop textfiler](../merge-text-files/).
