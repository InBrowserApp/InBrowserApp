## Generer en tallfølge for et regneark

Angi start, slutt og trinn. Behold **Ny linje** for å lime inn ett tall per rad i en kolonne. Velg **Tabulator** for én rad over flere kolonner. Komma legger til et komma og et mellomrom mellom elementene i en liste på én linje.

For serienumre angir du `007` som start, `012` som slutt og `2` som trinn. Legg til `INV-` som prefiks og `.txt` som suffiks. Listen inneholder `INV-007.txt`, `INV-009.txt` og `INV-011.txt`. Hvert navn er tekst. Nedlastingen lagrer dem i én TXT-fil.

## Hvorfor mangler det siste tallet noen ganger?

Slutten er en grense og vises bare når et trinn treffer den. Fra 10 ned til 1 med trinn 2 får du `10, 8, 6, 4, 2`. Hold trinnet positivt i begge retninger. Like endepunkter gir ett element.

## Behold innledende nuller når du limer inn

Innledende nuller i et av endepunktene bestemmer minste antall sifre. Bruk `001` for tre sifre eller `1` for å starte uten utfylling. Formater målceller som tekst før du limer inn, slik at regnearket beholder nullene.

Bruk [Legg til linjenumre](/no/tools/add-line-numbers/) for å nummerere eksisterende linjer. For tilfeldige verdier bruker du [tilfeldig tallgenerator](/no/tools/random-number-generator/).
