## Skapa en kampanjlänk med UTM-parametrar

Klistra in måladressen och fyll i kampanjuppgifterna. Välj **Kopiera webbadress** för att lägga in länken i ett nyhetsbrev, en annons eller ett inlägg på sociala medier. Välj **Använd exempel** för att se en länk som redan innehåller en frågeparameter och ett fragment.

## Välj kampanjparametrar

Google Analytics rekommenderar `utm_source` för att ange varifrån besöket kommer, `utm_medium` för medium eller kanal och `utm_campaign` för kampanjnamnet. För ett nyhetsbrev kan du till exempel använda `newsletter`, `email` och `spring_launch`. Lägg till kampanj-id eller källplattform om de används i dina rapporter. Använd `utm_term` för ett betalt sökord och `utm_content` för att skilja länkar eller annonsvarianter åt. [Google Analytics vägledning om kampanjadresser](https://support.google.com/analytics/answer/10917952)

## Behåll befintliga frågeparametrar och fragment

Verktyget ersätter en UTM-parameter när du fyller i motsvarande fält. Tomma fält lämnar befintliga parametrar oförändrade. Om webbadressen till exempel slutar på `?category=shoes#featured` behålls kategorin och fragmentet när kampanjparametrarna läggs till. Blanksteg och tecken utanför ASCII kodas i den färdiga webbadressen.

## Använd konsekventa kampanjnamn

Analytics kan redovisa `Newsletter` och `newsletter` som olika värden. Använd samma stavning och samma kombination av stora och små bokstäver i alla länkar. När du jämför länkplaceringar inom samma kampanj behåller du kampanjnamnet och varierar innehållsvärdet, till exempel med `header_button` och `footer_link`.
