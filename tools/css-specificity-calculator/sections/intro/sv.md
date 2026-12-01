## Beräkna och jämför CSS-selektorers specificitet

Klistra in en selektor eller en kommaseparerad lista och jämför vikterna sida vid sida. Prova `#app .link, nav a:hover`. När du jämför flera selektorer markeras den högsta vikten. Vid lika hög vikt markeras alla som har den.

## Läs specificitetens tre delar

Det första talet räknar ID-selektorer. Det andra räknar klasselektorer, attributselektorer och pseudoklasser. Det tredje räknar typselektorer och pseudoelement. Jämför talen från vänster till höger. Till exempel väger `(1, 0, 0)` tyngre än `(0, 10, 0)` eftersom det första talet skiljer sig. Den universella selektorn `*` och kombinatorer ger ingen vikt.

## Ta hänsyn till funktionella pseudoklasser

`:where()` ger noll vikt, vilket även gäller allt inom parenteserna. `:is()`, `:not()` och `:has()` använder den mest specifika selektorn i argumentlistan. `:nth-child()` och `:nth-last-child()` räknar pseudoklassen och lägger till den högsta specificiteten i en eventuell `of`-lista. För en nästlad selektor som `& .link` ersätter du `&` med den överordnade selektorlistan inuti `:is()`. Använd till exempel `:is(#app, .panel) .link` för en regel som är nästlad under `#app, .panel`.

## Se specificitetens roll i kaskaden

Specificitet jämför selektorer som matchar samma element när deklarationerna har samma ursprung, viktighetsnivå och kaskadlager. Vid lika specificitet kan avståndet till omfångets rot eller ordningen i källkoden avgöra. Använd webbläsarens utvecklarverktyg för att se hela kaskaden för ett element, inklusive inline-stilar.
