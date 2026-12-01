## Skapa en flytande storlek i CSS

Ange två bredder för webbläsarens visningsområde (viewport) och önskad storlek vid varje bredd. Ange till exempel att en rubrik ska vara `16px` vid `320px` och `32px` vid `1280px`. Kopiera det genererade `clamp()`-uttrycket till en egenskap som tar ett längdvärde, till exempel `font-size`, `padding` eller `gap`.

## Så fungerar clamp()

CSS använder ett minsta värde, ett föredraget värde och ett största värde. Det föredragna värdet kombinerar en fast del med en del i `vw` för att interpolera mellan start och slut. Utanför intervallet gäller storleken vid den närmaste ändpunkten. Om storleken ska minska när visningsområdet blir bredare anger du en mindre slutstorlek. Den mindre storleken står fortfarande först i CSS-uttrycket.

## Välj px eller rem

Använd `px` om båda gränserna ska anges i pixlar. Välj `rem` för gränser som utgår från rotelementets teckenstorlek och ange den storlek som din webbplats använder. När rotelementets teckenstorlek är `16px` motsvarar `24px` värdet `1.5rem`. Om den storleken ändras kan både de faktiska värdena och de bredder där gränserna nås ändras.

## Kontrollera resultatet vid olika bredder

Dra reglaget eller ange en bredd för att se den beräknade storleken i pixlar. Jämför startbredden, slutbredden och en bredd däremellan. Förhandsvisningen använder den teckenstorlek du har angett för rotelementet. För text kan du testa uttrycket på sidan vid olika bredder och zoomnivåer.
