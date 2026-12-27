## Gjør om tabulatorer til mellomrom

Lim inn kode og bruk samme tabulatorbredde som i redigeringsprogrammet. **Bare innrykk** endrer mellomrom og tabulatorer før første andre tegn på hver linje. Tabulatorer inne i kommentarer, tekst og datafelt blir stående. Slå av valget for å endre tabulatorer mellom kolonner i en tekstrapport.

Med fast tegnbredde kan tekstene se like ut. Se antallet under resultatet. Kopier teksten eller last ned en UTF-8-fil. Nettleseren gjør linjeslutt om til LF.

## Hvorfor en tabulator kan gi færre enn fire mellomrom

Med bredde 4 ligger tabulatorstoppene i kolonne 4, 8, 12 og så videre, regnet fra null. En tabulator går til neste stopp. `→` betyr én tabulator og `·` ett mellomrom.

- `→item` blir `····item`.
- `··→item` blir også `····item` fordi to kolonner allerede er fylt.
- Uten begrensning til innrykk blir `name→42` til `name····42`. Tabulatoren går fra kolonne 4 til 8.

## Gjør om mellomrom til tabulatorer

Velg **Mellomrom til tabulatorer** for å forkorte rekker av vanlige mellomrom. Med bredde 4 blir seks innledende mellomrom én tabulator og to mellomrom. Enkle mellomrom mellom ord beholdes. Utvidelse gir samme kolonneplassering, men kombinasjonen av tegn kan endres.

Hvert Unicode-kodepunkt teller som én kolonne. Terminaler kan vise brede tegn, emojier og kombinerende tegn annerledes. Inndata behandles som ren tekst. Sjekk strengliteraler, tabulatorseparerte filer og oppskrifter i Makefile før lagring, siden tabulatorer kan ha betydning.

[Finn usynlige tegn](../unicode-invisible-character-checker/) eller [fjern ekstra mellomrom](../remove-extra-spaces/) i løpende tekst.
