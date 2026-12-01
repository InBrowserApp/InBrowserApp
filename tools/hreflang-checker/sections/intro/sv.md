## Kontrollera HTML eller en XML-webbplatskarta

Klistra in HTML-koden från sidans head-del eller öppna en lokal HTML-fil för att granska de alternativa länkarna. Ange den publicerade sidans webbadress om HTML-koden saknar en absolut kanonisk webbadress. Välj **XML-webbplatskarta** för att kontrollera `xhtml:link`-annoteringar i en webbplatskarta. Verktyget granskar den angivna källkoden i webbläsaren.

## Läs språkkoder och alternativa webbadresser

Använd en språkkod som stöds, till exempel `en`, med en valfri kod för skriftsystem eller region, som i `zh-Hans` eller `en-GB`. Använd `x-default` om du vill ange en standardsida. Varje alternativ länk behöver en absolut webbadress. Om samma språkkod anges flera gånger på en sida kan det bli oklart vilken version som avses.

## Kontrollera länkar till den egna sidan och returlänkar

En sida med hreflang bör innehålla en länk till sig själv. Om den alternativa sidan finns i webbplatskartan kan verktyget kontrollera om den länkar tillbaka till källsidan. **Returlänken är inte kontrollerad** betyder att det angivna underlaget inte räcker för den kontrollen. Ange en webbplatskarta med båda sidorna för att jämföra dem i samma kontroll.

## Granska resultaten före publicering

Börja med sidor där kontrollen hittade problem. Rätta HTML-koden eller webbplatskartan och kontrollera den uppdaterade uppmärkningen igen. Kontrollera att varje alternativ länk går till den avsedda publicerade språkversionen. [Vägledning om lokaliserade sidversioner från Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions)
