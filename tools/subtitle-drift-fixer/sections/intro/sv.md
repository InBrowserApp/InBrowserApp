## Så synkroniserar du undertexter som gradvis hamnar ur synk

1. Välj en SRT-fil eller en fristående WebVTT-fil. Verktyget fyller i två tider från undertexterna, en från början och en från slutet av filen. Du kan ändra tiderna för att använda två rader du känner igen.
2. Leta upp samma rad i videon för varje synkpunkt. Ange när den ska börja under **Rätt tid i videon**. Välj två ställen långt ifrån varandra i samma klippversion.
3. Jämför tiderna i förhandsvisningen och ladda ned den korrigerade undertextfilen i ursprungligt format. Filen stannar på din enhet.

## Exempel på en gradvis tidsjustering

Anta att undertexten vid 00:00:10.000 ska börja vid 00:00:11.000 i videon och att undertexten vid 00:01:50.000 ska börja vid 00:01:53.000. Ange dem som de två tidsparen. En undertext vid 00:01:00.000 flyttas då till 00:01:02.000. Samma korrigering gäller för start- och sluttider. Om alla rader ligger lika mycket fel använder du samma tidsskillnad vid båda synkpunkterna.

## Vad den korrigerade filen behåller

Resultatet behåller den ursprungliga undertexten. Inställningar per textblock, stilar och regioner i WebVTT följer med. Tidsstämplar inne i texten flyttas med respektive block. Visningstid före 00:00 klipps bort. Två synkpunkter korrigerar en tidsförskjutning som förändras jämnt i samma klippversion. Använd **Undertextkonverterare** om du först behöver öppna ett annat undertextformat eller en fil med en annan kodning. Verktyget läser filer i UTF-8 eller i UTF-16 med byteordningsmarkering (BOM) och sparar resultatet i UTF-8.
