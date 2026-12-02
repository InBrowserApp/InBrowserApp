## Så slår du ihop undertexter på två språk

1. Välj de två undertextfilerna för samma video. Båda fälten tar emot SRT- och WebVTT-filer.
2. Välj filen för språket du vill läsa först i **Övre undertexter**. Välj **Byt ordning på undertexterna** om du vill ha det andra språket överst.
3. Granska den tvåspråkiga förhandsvisningen och välj **Ladda ned SRT**. De två undertextfilerna och den sammanslagna filen stannar på din enhet.

## Så kombineras överlappande undertexter

Verktyget använder undertexternas tider för att avgöra vilka texter som visas samtidigt. Om ett textblock visas från sekund 2 till 6 och det andra från sekund 4 till 8, visas båda språken från sekund 4 till 6. Det första blocket visas ensamt från sekund 2 till 4 och det andra från sekund 6 till 8. Det fungerar även när ett längre block överlappar flera kortare block på det andra språket.

## Förbered filerna för ett läsbart resultat

Använd undertextfiler för samma klippversion och synkronisera dem innan du slår ihop dem. SRT-filen bevarar texten och enkel formatering som fetstil, kursiv och understrykningar. Placeringar, stilmallar och undertextidentifierare i WebVTT hör till källfilen. Verktyget läser UTF-8 eller UTF-16 med byteordningsmarkering (BOM) och sparar SRT-filen i UTF-8. Använd **Undertextkonverterare** för att öppna en fil med äldre kodning eller konvertera ett annat textbaserat undertextformat.
