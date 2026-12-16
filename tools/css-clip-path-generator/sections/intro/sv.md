## Så skapar du en CSS-urklippsbana

Välj en startform och dra dess numrerade punkter. Välj en punkt för att justera X- och Y-koordinaterna med reglagen, eller ge punkten fokus och tryck på en piltangent för att flytta den en procentenhet. Välj samma startform igen för att återställa den.

**Lägg till punkt** infogar en ny punkt halvvägs till nästa, även på avslutningskanten från sista till första punkten. Flytta den för att skapa en inskärning eller ett nytt hörn. **Ta bort punkt** raderar den valda punkten tills tre återstår. Använd punktväljaren för att nå överlappande punkter.

## Så fungerar polygonkoordinater

Kopiera deklarationen till en CSS-regel för en bild, banner eller ett annat element. Den här triangeln har till exempel en spets mitt på överkanten och en bas längs nederkanten:

```css
clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
```

Varje par anger vågrätt avstånd från vänster och lodrätt avstånd från toppen. Webbläsaren förbinder punkterna i ordning och sluter polygonen. Om kanter korsas, flytta tillbaka punkterna till konturordningen. Procentvärden skalas med elementets bredd och höjd, så en kvadratisk förhandsvisning sträcks på en bred banner.

Urklippningen döljer området utanför polygonen, inklusive eventuell text där. Den ursprungliga rektangulära rutan tar fortfarande plats i layouten. För rundade hörn, prova [CSS border-radius-generatorn](/sv/tools/css-border-radius-generator/). För att fylla formen med en färgövergång använder du [CSS-gradientgeneratorn](/sv/tools/css-gradient-generator/).
