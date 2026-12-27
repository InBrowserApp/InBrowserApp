## Omvandla en textkolumn till regex

Klistra in ett värde per rad från ett kalkylblad, en sökordslista eller en rapport. Generatorn behandlar varje post som bokstavlig text. Den hoppar över tomma rader, tar bort exakta dubbletter och behåller skillnader mellan stora och små bokstäver. Stäng av borttagning av blanksteg om blanksteg i början eller slutet spelar roll. Listan stannar i webbläsaren.

Använd verktyget för att filtrera en rapport efter flera landningssidor, hitta en uppsättning produkt-ID:n eller gruppera olika stavningar av ett varumärke. För en enda kommaseparerad rad kan du först använda [listkonverteraren](../comma-separated-list-converter/) för att placera varje post på en egen rad.

## Så fungerar mönstret

Prova exemplet med `v1.2`, `C++` och `A|B`. Matchning av hela värden ger `^(?:v1\.2|C\+\+|A\|B)$`. Lodstrecken utan escape skiljer alternativen åt. Omvända snedstreck gör punkten, plustecknen och strecket i `A|B` bokstavliga. Gruppen utan fångst gör att båda ankarna gäller för alla alternativ.

- **Hela värdet** använder `^` och `$`. Det matchar `v1.2`, men inte `v1x2` eller `v1.20`.
- **Innehåller** utelämnar båda ankarna så att en sökning kan hitta `C++` i `Learn C++ today`.
- **Börjar med** behåller bara `^`. Använd det för sökvägsprefix som `/shop/`.
- **Slutar med** behåller bara `$`. Använd det för filändelser som `.pdf`.

Längre poster kommer först så att en sökning efter `cat` och `catalog` kan matcha hela `catalog`. Mönstrets längd räknas i UTF-16-kodenheter, inklusive escape-tecken och ankare.

## Var du klistrar in resultatet

Kopiera mönstret till ett regexfält eller [regextestaren](../regex-tester-replacer/). Resultatet har inga omgivande snedstreck eller flaggor. Välj en sökfunktion i målverktyget för att söka efter delsträngar. Ett verktyg som alltid jämför hela fältet kräver fortfarande en fullständig matchning. Skiftlägeskänslighet och beteende över flera rader beror på målverktyget.

Om du lägger in mönstret i en sträng inom citattecken i källkod ska du följa språkets escape-regler. En bokstavlig punkt är till exempel `\.` i ett regexfält och `"\\."` i en JSON-sträng. Vissa tjänster begränsar mönstrets längd, så prova ett mindre urval om en lång lista avvisas.
