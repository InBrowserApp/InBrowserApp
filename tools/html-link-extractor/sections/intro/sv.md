## Så extraherar du länkar från HTML

Klistra in källkoden till en artikel, navigeringsmeny eller e-postmall, eller öppna en HTML-fil i UTF-8 på högst 2 MiB. Verktyget listar länkar i dokumentordning, inklusive dubbletter. Det läser uppmärkningen lokalt utan att ladda bilder, köra skript eller öppna länkar.

Använd **Kopiera URL:er** för ett mål per rad. Välj **Ladda ner CSV** för att granska mål, länktext och `rel`-värden i ett kalkylblad. Upprepade länkar låter dig jämföra etiketter för samma mål.

## Omvandla relativa länkar till fullständiga URL:er

Klistra till exempel in den här länken och ange `https://example.org/docs/start` som ursprungssidans URL.

```html
<a href="../prices" rel="nofollow">Pricing</a>
```

Målet är `https://example.org/prices`, länktexten är `Pricing` och relationen är `nofollow`. Om den första `<base href>` i HTML-koden är giltig har den företräde. Utan en basadress förblir relativa länkar relativa.

## Vilka länkar ingår?

Verktyget läser icke-tomma `href`-värden i `<a>` och `<area>`. Det inkluderar webblänkar, fragment, e-post- och telefonlänkar. Andra scheman som `javascript:` och `data:` hoppas över. Bildlänkar kan använda alternativtext. Etiketter kommer från källan och kan skilja sig från den renderade sidan.

Länkar som bara skapas av skript saknas i statisk HTML. För ren text eller Markdown, använd [Extrahera URL:er ur text](/sv/tools/url-extractor/). För att läsa omgivande stycken, använd [HTML till text](/sv/tools/html-to-text-converter/).
