## Så skapar du en CSS-easingkurva

Välj en förinställning eller dra de två kontrollpunkterna. Du kan också ange deras koordinater direkt. Välj **Spela upp** för att jämföra kurvan med linjär rörelse under samma tid. Kopiera värdet till en CSS-övergång eller använd det som värde för `animation-timing-function`.

Till exempel gör `transition: transform 300ms cubic-bezier(0.42, 0, 0.58, 1);` att en ändring av `transform` börjar långsamt, ökar farten och sedan saktar ned. Kurvan motsvarar `ease-in-out`. Ändra `300ms` för att justera längden utan att ändra kurvan.

## Så läser du grafen

Den vågräta axeln visar förfluten tid som en andel av varaktigheten. Den lodräta axeln visar förloppet från startvärdet till slutvärdet. En brantare del betyder snabbare förändring. Grafen beskriver tidsförloppet, inte den bana ett objekt följer på skärmen.

Ändpunkterna ligger kvar på `(0, 0)` och `(1, 1)`. De fyra talen i `cubic-bezier(x1, y1, x2, y2)` beskriver de två mellanliggande kontrollpunkterna. CSS kräver att båda X-koordinaterna ligger mellan 0 och 1. Y kan ligga utanför intervallet. Prova `cubic-bezier(0.34, 1.56, 0.64, 1)` för att se ett objekt passera målet och återvända. Egenskaper med begränsade intervall, till exempel opacitet, kan dölja effekten.

## Vilken förinställning ska jag använda?

Prova `ease-out` för ett element som snabbt kommer in och saktar ned till stillastående. Använd `ease-in` för en utgång som accelererar. Välj `linear` för konstant hastighet. Ta hänsyn till användarens inställning `prefers-reduced-motion` när du animerar ett gränssnitt. För en hovringseffekt på ett kort kan du använda [CSS-skuggeneratorn](/sv/tools/css-box-shadow-generator/) för att utforma de två skugglägena.
