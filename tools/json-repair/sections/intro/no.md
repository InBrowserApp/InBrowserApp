## Rett ugyldig JSON

Lim inn teksten eller åpne en UTF-8-fil, og velg **Reparer JSON**. Sammenlign resultatet med inndataene. Slå på **Vis endringer** for å se tillegg understreket og fjerninger gjennomstreket. **Kopier JSON** og **Last ned JSON** bruker alltid det rene resultatet, også når sammenligningen vises. Reparasjonen skjer lokalt i nettleseren.

## Hvilke JSON-feil kan repareres?

For eksempel blir `{name: 'Ada', active: True,}` til `{"name": "Ada", "active": true}`. Verktøyet setter anførselstegn rundt nøklene, endrer enkle anførselstegn til doble, konverterer den boolske verdien og fjerner det siste kommaet. Det kan også fjerne kommentarer og Markdown-kodegjerder, sette inn manglende kommaer og lukke enkelte ufullførte arrayer eller objekter.

Hvis et API-svar slutter midt i en array, kan en avsluttende hakeparentes gjøre det gyldig igjen. Manglende poster kan ikke gjenopprettes. Kontroller det siste elementet mot kilden før du importerer resultatet. Hvis du ser et linje- og kolonnenummer, kontroller stedet og den foregående verdien i originalen, og prøv igjen.

## Endrer reparasjonen dataene mine?

Gyldig JSON passerer uendret. Et tall som `9007199254740993` beholder sifrene fordi verktøyet returnerer teksten i stedet for å bygge den opp igjen fra JavaScript-tall. Andre programmer kan avrunde store identifikatorer når de leser filen.

For ugyldige inndata utleder [jsonrepair](https://github.com/josdejong/jsonrepair) en mulig retting. Verktøyet kontrollerer at resultatet kan tolkes som JSON. En streng er også gyldig JSON, og en gjentatt nøkkel kan bestå kontrollen. Se gjennom verdiene og strukturen før du stoler på dem. Hvis et system krever bestemte felt eller typer, valider resultatet mot systemets JSON Schema.
