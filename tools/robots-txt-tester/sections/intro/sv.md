## Kan Googlebot genomsöka den här webbadressen?

Klistra in reglerna från webbplatsens `/robots.txt`, ange en fullständig webbadress eller en sökväg som `/shop/item` och välj namnet på en sökrobot. Resultatet uppdateras medan du redigerar. Använd radnumret för att hitta regeln som avgör resultatet. Skapa en ny fil med [robots.txt-generatorn](../robots-txt-generator/).

Testaren tillämpar reglerna på sökvägen och frågesträngen. Fragment som `#reviews` ignoreras. Den kontaktar inte webbplatsen, kontrollerar inte HTTP-svar och verifierar inte att filen tillhör värden. I drift måste schema, värd och port stämma överens.

## Vilken regel gäller?

Testaren kombinerar grupper med samma användaragenttoken utan att skilja på stora och små bokstäver. Gruppen `*` används bara om det inte finns någon exakt grupp. Testa en produkttoken som `Googlebot` eller `Bingbot`, inte en webbläsares fullständiga användaragentsträng. Enskilda sökrobotar kan använda alias eller andra reservgrupper.

Sökvägar skiljer på stora och små bokstäver. Det längsta matchande mönstret gäller; vid lika längd vinner `Allow`. Till exempel blockerar `Disallow: /shop/` sökvägen `/shop/item`, men `Allow: /shop/public/` låter en sökrobot besöka `/shop/public/catalog`. Ett tomt `Disallow:` innebär ingen begränsning.

En asterisk matchar noll eller fler tecken. Ett dollartecken sist markerar slutet. Därför blockerar `Disallow: /*.pdf$` sökvägen `/guide.pdf`, men matchar inte `/guide.pdf?v=2`. Testaren accepterar upp till 500 KiB och utvärderar `User-agent`, `Allow` och `Disallow`. Andra fält som `Sitemap` avgör inte åtkomsten för genomsökning.

## Kan en blockerad sida ändå visas i sökresultat?

Ja. Sökmotorer kan hitta webbadressen via länkar. En sökrobot som blockeras av robots.txt kan normalt inte läsa sidans `noindex`-instruktion. Använd autentisering för privat innehåll. Se [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309) och [Googles exempel](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt) för matchningsreglerna.
