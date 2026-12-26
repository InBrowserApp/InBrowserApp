## Slik fjerner du aksenter fra latinske bokstaver

Lim inn en liste eller et avsnitt og kopier resultatet. For eksempel blir `Crème brûlée, São Paulo, Hà Nội` til `Creme brulee, Sao Paulo, Ha Noi`. Store og små bokstaver, tegnsetting og linjeskift beholdes. Konverteringen skjer i nettleseren.

Dette kan hjelpe deg med å sammenligne navn i regneark eller lage søkeord for et system som ignorerer aksenter. Behold den opprinnelige skrivemåten for visning. Ulike ord som de spanske `año` og `ano` kan bli identiske, så kontroller treff før du slår sammen oppføringer.

## Hvorfor forblir noen bokstaver uendret?

Bokstaver som `ø` og `ł` deles ikke opp i en grunnbokstav og en aksent i Unicode. Slå på ekstra erstatninger for å endre `Łódź` til `Lodz` og `Straße` til `Strasse`. Dette alternativet bruker følgende tilnærminger, inkludert store bokstaver der det er aktuelt.

```text
æ → ae   œ → oe   ß → ss   þ → th
ø → o    ł → l    đ → d    ð → d
ħ → h    ı → i
```

Disse erstatningene garanterer ikke ASCII-resultat. Andre skriftsystemer og emojier forblir uendret. Bruk [slug-generatoren](../slug-generator/) for en URL-del med små bokstaver og skilletegn.

## Hvorfor to identiske aksenter kan lagres forskjellig

Bokstaven `é` kan være ett tegn eller en `e` etterfulgt av en kombinerende akutt aksent. Verktøyet bruker kanonisk Unicode-dekomponering til å skille aksenter fra latinske bokstaver og fjerne tegnene i begge skrivemåter. Prøv [Unicode-normalisereren](../unicode-normalizer/) for å sammenligne kodepunktene uten å miste aksentene.
