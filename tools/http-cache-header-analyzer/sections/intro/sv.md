## Analysera HTTP-cachehuvuden

Kopiera svarshuvudena för en begäran från fliken Nätverk i webbläsarens utvecklarverktyg. Du kan också använda utdata från `curl -I` för en adress som hanterar HEAD och GET på samma sätt. Klistra in ett huvud per rad. HTTP-statusraden är valfri. Om texten innehåller flera HTTP-svar i följd används det sista svaret. Texten bearbetas i din webbläsare.

## Jämför giltighetstiden i webbläsaren och CDN:et

Med `Cache-Control: public, max-age=300, s-maxage=3600` gäller svaret i webbläsarens cache i fem minuter. I en delad cache, som ett CDN eller en proxy, gäller svaret i en timme eftersom `s-maxage` har företräde där. Om inget av åldersdirektiven gäller beräknar verktyget skillnaden mellan `Expires` och `Date` när uppgifterna finns.

Giltighetstiden räknas från det att ursprungsservern skapade svaret. En del av tiden kan redan ha gått när svaret når dig. I `Age` kan du se vilken ålder en tidigare cache i kedjan rapporterade. Huvudena beskriver cachningsreglerna. Kontrollera CDN:ets svarshuvuden eller loggar för att se om svaret faktiskt hämtades från cachen. Begärans metod, svarets statuskod, behörighetsuppgifter och CDN-inställningar kan också påverka om svaret lagras.

## Förstå lagring och omvalidering

`no-store` innebär att cacher ska låta bli att lagra svaret. `private` tillåter lagring i användarens egen cache. `no-cache` kräver en kontroll före återanvändning. En cache kan använda `ETag` eller `Last-Modified` för att göra kontrollen med en villkorad begäran. Om innehållet är oförändrat kan servern svara med `304 Not Modified`. Om `private` eller `no-cache` anger fältnamn inom citattecken kan cacher som stöder formatet utelämna de angivna fälten. Verktyget beskriver svaret med alla fält inkluderade.

`Vary` anger vilka huvuden i begäran som skiljer olika versioner av svaret åt. Med `Vary: Accept-Encoding` skiljer cachen till exempel på svar beroende på vilka kodningar klienten accepterar. `Vary: *` gör att ett lagrat svar aldrig matchar en senare begäran utifrån huvudenas värden. Se [MDN:s guide till HTTP-cachning](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) och [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html).
