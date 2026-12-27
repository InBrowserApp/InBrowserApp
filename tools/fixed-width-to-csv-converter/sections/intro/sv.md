## Dela en rapport med fast bredd i kolumner

En fil med fast bredd lagrar varje fält på en känd position. Ett namn kan innehålla blanksteg och ett saknat värde kan uppta en hel kolumn med utfyllnad. Använd fältbredderna i postlayouten för att dela varje rad utan att gissa var värden slutar.

Klistra in posterna eller öppna en UTF-8-fil. Ange bredder i tecken inklusive utfyllnad. Med `4,12,*` tar första fältet tecken 1 till 4, andra 5 till 16 och sista allt från position 17.

## Exempel med kommatecken i ett namn

Efter att blanksteg runt fälten tagits bort ser CSV-filen ut så här.

```text
0007Lee, Sam    West
0012Ana Cruz    North
```

```csv
0007,"Lee, Sam",West
0012,Ana Cruz,North
```

Omvandlaren citerar fält med kommatecken och dubblerar inbäddade dubbla citattecken. Stäng av trimning för att behålla utfyllnad. Tomma rader hoppas över. Korta rader behåller tillgänglig text och saknade fält lämnas tomma. Om en post är för lång, justera bredderna eller lägg till en sista jokerkolumn före export.

## Kontrollera filens layout

Bredder räknar Unicode-kodpunkter. Ett brett tecken kan uppta två skärmpositioner och en kombinerad accent kan använda en extra kodpunkt. Bytebaserade layouter kan ge andra gränser. För äldre kodning använder du först [textkodningsomvandlaren](/sv/tools/text-encoding-converter/). För tabbavgränsade data använder du [CSV-avgränsaromvandlaren](/sv/tools/csv-delimiter-converter/).

Omvandlingen sker lokalt. Kalkylprogram kan ta bort inledande nollor eller köra formler. Importera identifierare och opålitliga fält som text. Använd [CSV-redigeraren](/sv/tools/csv-editor/) för att granska posterna.
