## Konvertera MP4 till animerad WebP

Välj en video eller släpp den på sidan. Dra de två handtagen för att välja ett klipp eller ange start och slut i sekunder. Ange bredd och bildfrekvens och välj **Skapa WebP**. Förhandsvisa loopen och ladda ner `.webp`-filen. Videon stannar på enheten.

Välj exempelvis sekund 2 till 5 i en skärminspelning. Vid 10 bilder per sekund innehåller loopen på tre sekunder 30 bilder. En bredd på 480 pixlar ger ett 16:9-klipp höjden 270 pixlar.

## Hur gör jag filen mindre?

Korta först klippet. Om bredden halveras halveras även höjden, så varje bildruta får ungefär en fjärdedel så många pixlar. Lägre bildfrekvenser fungerar för enkla gränssnittsdemonstrationer. Vid snabb rörelse, prova 15 eller 20 bilder per sekund och jämför förhandsvisningen.

Konverteraren samplar videon direkt och komprimerar varje bildruta med förstörande WebP-komprimering. Bildförhållandet behålls och animationen loopar utan ljud. För längre scener eller ljud, behåll en videofil och använd [videotrimmern](../video-trimmer/).

## Vilka videor fungerar?

Webbläsaren måste kunna avkoda videon och koda WebP från en canvas. MP4 och WebM är behållarformat, så stödet beror även på kodeken. Om videon inte öppnas, prova en annan kodning eller webbläsare.

Animerad WebP stöder fler färger än GIF utan mellanliggande palettkonvertering. För en app som kräver GIF, använd [Video till GIF](../video-to-gif/). För enskilda bilder, använd [verktyget för animerad WebP](../animated-webp-maker/).
