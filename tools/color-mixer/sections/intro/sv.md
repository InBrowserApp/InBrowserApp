## Så blandar du två färger

Välj två färger eller klistra in deras HEX-koder. Både `#09F` och `0099FF` ger samma blå färg. Använd reglaget för att ange andelen av den andra färgen eller välj ett färgprov för att prova ett förinställt blandningsförhållande. Vid 0 % får du den första färgen och vid 100 % den andra.

Om du vill ha en ljusare bakgrund på en knapp kan du utgå från din profilfärg och blanda in vitt. Blanda i svart för en mörkare nyans. Kontrollera kontrasten mot texten innan du använder färgen.

## Därför påverkar blandningsmetoden resultatet

**sRGB** beräknar ett viktat medelvärde för var och en av de kodade kanalerna för rött, grönt och blått. Lika delar `#FF0000` och `#0000FF` ger `#800080` efter avrundning. På så sätt hittar du mittpunkten mellan två RGB-koder.

**Linjärt sRGB** omvandlar varje kanalvärde till ljusintensitet före blandningen och räknar sedan om resultatet till sRGB. Lika delar svart och vitt ger `#BCBCBC` i linjärt sRGB och `#808080` i sRGB. Skillnaden syns tydligast när de två färgerna ligger långt ifrån varandra.

## Vilket värde ska jag kopiera?

HEX och RGB beskriver samma ogenomskinliga färg, avrundad till 8 bitar per kanal. Kopiera CSS-uttrycket om du vill kunna ändra blandningsmetod och proportioner senare. Exempelvis blandar `color-mix(in srgb, #FF0000 75%, #0000FF 25%)` tre delar rött med en del blått. CSS kan behålla decimalerna i kanalvärdena tills färgen visas.

Färgblandaren arbetar med ogenomskinliga skärmfärger. När du blandar målarfärg påverkas resultatet av pigment och belysning. Samma proportioner kan därför ge en annan nyans på papper.
