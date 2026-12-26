## Skapa en frostad glasskiva med CSS

Välj en ljus eller mörk färgton och justera oskärpa och opacitet över exempelbilden eller ett foto från din enhet. Prova 16 px oskärpa och 60 % opacitet för färgtonen på ett kort över ett detaljrikt foto. Högre opacitet döljer mer av bakgrunden. Vid 100 % är panelen heltäckande och en ändring av oskärpan ger ingen synlig effekt.

Kopiera CSS-koden till din stilmall och lägg till `class="glass-panel"` på ett kort eller ett navigeringsfält. Ange inre avstånd och layout i dina egna stilar. Placera ett foto eller en [CSS-färgövergång](/sv/tools/css-gradient-generator/) bakom panelen. Förhandsvisningsbilden stannar i webbläsaren och ingår inte i den kopierade CSS-koden.

## Varför är texten skarp men bakgrunden oskarp?

Egenskapen `backdrop-filter` ändrar pixlarna bakom panelen. En halvgenomskinlig bakgrund låter dem synas igenom, medan panelens text och ikoner förblir skarpa. Om du anger `opacity` på hela elementet blir även innehållet genomskinligare. Använd [CSS-filtergeneratorn](/sv/tools/css-filter-generator/) för att göra själva bilden oskarp.

En enfärgad yta har inga detaljer att göra oskarpa. Om effekten saknas, kontrollera att panelen överlappar bakgrunden och att ett överordnat element med egen opacitet eller eget filter inte begränsar bakgrundsområdet. Oskärpa är en visuell effekt och döljer inte känsligt innehåll på ett säkert sätt.

## Kontrollera reserven och textkontrasten

Regeln börjar med en heltäckande bakgrund. Webbläsare som stöder bakgrundsfilter använder glaseffekten, såvida inte en inställning för minskad genomskinlighet som stöds begär en heltäckande panel. Slå på den heltäckande förhandsvisningen för att jämföra versionerna utan att ändra koden.

Kontrollera läsbarheten över de ljusaste och mörkaste områdena, särskilt om panelen rör sig när du skrollar. För vanlig text bör kontrastförhållandet vara minst 4,5 till 1. Ta ett färgprov av den renderade bakgrunden bakom texten och kontrollera det med [färgkontrastkontrollen](/sv/tools/color-contrast-checker/).
