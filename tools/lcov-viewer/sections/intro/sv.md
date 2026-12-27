## Så läser du en lcov.info-rapport

Öppna LCOV-textfilen från en lokal testkörning eller en CI-artefakt. Ett JavaScript-projekt med Istanbul kan till exempel skriva den till `coverage/lcov.info`. Visaren läser filen i webbläsaren utan att hämta källfiler. Sök efter en sökväg eller visa bara filer med otäckta rader. Kopiera radnumren till en granskningskommentar och öppna motsvarande revision i editorn.

## Vad räknas som en täckt rad?

En `SF:`-post inleder en källfil. I `DA:5,0` är första talet radnumret och det andra antalet körningar: rad 5 har aldrig körts. Ett positivt antal täcker raden en gång, även om testet körde den tusentals gånger. Intervallet `5-6, 9` betyder att rad 5, 6 och 9 missades.

Exemplet täcker 3 av 6 rader, 3 av 4 och 2 av 2 i tre filer. Total täckning är 8 ÷ 12 ≈ 66,67 %. Varje rapporterad rad väger lika. Medelvärdet av de tre filprocenten blir 75 % och överskattar täckningen.

## Varför kan resultatet skilja sig från CI?

Bara rader i `DA:`-poster räknas; filer utan sådana utelämnas. Upprepade poster för samma sökväg och rad räknas en gång, och träff i något test räknas som täckt. Olika stavningar av sökvägar hålls separata. Använd samma källrevision; versions- eller kontrollsummefel stoppar beräkningen.

Vyn omfattar inte funktions- och grentäckning. Att en rad körts bevisar inte att alla villkor testats eller att testerna lyckades. För att granska misslyckade och överhoppade tester, öppna motsvarande resultat i [JUnit XML-visaren](/sv/tools/junit-xml-viewer/).
