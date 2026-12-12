## Så extraherar du en tabell från en PDF

Öppna en faktura, ett kontoutdrag eller en rapport i PDF-format. Gå till sidan där tabellen finns och dra en ruta runt kolumnrubrikerna och raderna. Välj **Använd hela sidan** om sidan bara innehåller tabellen.

I **Förhandsvisning av tabellen** ser du hur uppgifterna kommer att se ut i ett kalkylblad. Om två kolumner har slagits ihop eller ett värde hamnat i fel kolumn väljer du **Justera kolumngränser** och flyttar gränsen till mellanrummet mellan kolumnerna. Välj **Ladda ner Excel** för en redigerbar XLSX-arbetsbok eller **Ladda ner CSV** för en UTF-8-fil som du kan importera i ett annat program.

## Kombinera en tabell över flera PDF-sidor

Om ett kontoutdrag eller en rapport upprepar samma tabellayout, öppna tabellens första sida. Markera rubriken och raderna, men lämna sidnummer och sidfötter utanför rutan. Kontrollera kolumngränserna, välj **Kombinera sidor**, ange **Sista sidan** och välj **Förhandsgranska kombinerad tabell**. Verktyget använder samma område och gränser på varje efterföljande sida.

Om sidorna 2 till 5 exempelvis börjar med `Datum`, `Beskrivning` och `Belopp`, behåller resultatet en rubrik och hoppar över tre upprepade rader. **Hoppa över matchande första rader** påverkar bara första raden på varje senare sida när alla celler matchar. Stäng av alternativet för en tabell utan rubrik. Dubbla transaktioner på andra ställen finns kvar i tabellen.

Granska sidövergångarna i förhandsvisningen. Kopiering och nedladdning omfattar hela den kombinerade tabellen utan sidetiketter. Om kolumnerna förskjuts, rubriken sträcker sig över flera rader eller en post fortsätter på nästa sida, kontrollera raderna manuellt. Olika layouter kan exporteras separat. En sida utan markerbar text i det valda området stoppar åtgärden och visar sidnumret.

## Vilka PDF-filer fungerar bäst?

Verktyget läser text som går att markera i det valda området och delar in den i rader och kolumner. Tabeller med synliga rutnätslinjer eller jämnt justerad text fungerar bäst. Om PDF-filen är skannad kan du först göra texten markerbar med PDF OCR. Kontrollera totalsummor och identifierare i förhandsvisningen innan du använder dem i ett kalkylblad.

Du kan markera en annan tabell och exportera den separat utan att öppna PDF-filen igen. PDF-filen och tabelluppgifterna bearbetas i webbläsaren.

I Excel-filen sparas identifierare med inledande nollor som text. Vid CSV-export sätts en apostrof före text som ser ut som en formel, så att kalkylprogram kan läsa den som data.
