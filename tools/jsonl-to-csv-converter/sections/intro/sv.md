## Omvandla JSON Lines till CSV

Klistra in JSON Lines (JSONL eller NDJSON) eller öppna en UTF-8-fil från din enhet. Lägg ett JSON-objekt på varje rad. Välj en avgränsare och klicka på **Omvandla till CSV**. Kopiera eller ladda sedan ner resultatet för att använda det i Excel, Google Kalkylark eller ett annat dataverktyg. Omvandlingen sker i webbläsaren.

## Så blir posterna tabellrader

Varje objekt blir en rad. Nycklarna från alla poster blir kolumnrubriker i den ordning de först förekommer. Därför får även fält som dyker upp längre ner en egen kolumn. Fält som saknas och JSON-värdet `null` ger tomma celler. Tomma rader hoppas över. Nästlade objekt och arrayer bevaras som JSON i en cell så att de går att läsa in som strukturerade värden senare.

En första post med fälten `id` och `status` och en andra med `id` och `tags` ger tre kolumner med rubrikerna `id`, `status` och `tags`. På den första raden är cellen `tags` tom. På den andra raden är cellen `status` tom, medan hela `["beta","mobile"]` får plats i cellen `tags`.

## Öppna CSV i ett kalkylark

Använd komma för vanlig CSV, semikolon om dina importinställningar kräver det eller tabb för tabbavgränsade värden. Låt **Behandla formler som text** vara aktiverat när du öppnar data från en okänd källa i ett kalkylark. Funktionen lägger till en inledande apostrof i celltexter och rubriker som annars kan tolkas som formler. Stäng av den om mottagarsystemet förväntar sig den ursprungliga texten.
