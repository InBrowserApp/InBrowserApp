## Slik gjør du tekst om til en JSON-streng

Skriv eller lim inn tekst i feltet **Ren tekst**. Velg **Prøv eksempel** for å teste med en ferdig tekst. I **JSON-streng** ser du hele verdien med doble anførselstegn rundt. Du kan lime den rett etter en nøkkel som `"message":`. For eksempel blir `Hun sa "Hei".` til `"Hun sa \"Hei\"."`. Med **Kopier streng** kopierer du verdien akkurat slik den vises. Teksten blir i denne nettleserfanen.

Et dobbelt anførselstegn blir til `\"`, en bakstrek til `\\`, et linjeskift til `\n` og en tabulator til `\t`. Windows-stien `C:\notes\plan.txt` blir til `"C:\\notes\\plan.txt"`. De doble bakstrekene hindrer at den første `\n` i stien tolkes som et linjeskift. Vanlige bokstaver og emojier kan stå uendret i JSON.

## Slik gjør du en JSON-streng om til ren tekst

Lim inn en verdi fra en logg eller et API-svar i feltet **JSON-streng**. Du kan ta med de doble anførselstegnene rundt strengen eller bare lime inn tegnene mellom dem. Både `"first\nsecond"` og `first\nsecond` gir to linjer. Med **Kopier tekst** kopierer du linjene uten anførselstegnene rundt.

Verktøyet tolker ett lag med escape-sekvenser om gangen. For eksempel gir `"first\\nsecond"` én enkelt linje, `first\nsecond`, med en bakstrek etterfulgt av bokstaven `n`. Får du en feilmelding, bør du se etter en ufullstendig escape-sekvens, et faktisk linjeskift eller et dobbelt anførselstegn uten bakstrek foran. En Unicode-sekvens som `\u00E9` krever fire heksadesimale sifre.

## Slik legger du inn JSON som en streng i et annet JSON-dokument

Noen API-er forventer et helt JSON-dokument som en streng. Lim inn `{"id":42}` i feltet **Ren tekst** for å få `"{\"id\":42}"`. Verktøyet behandler dokumentet som tekst og bevarer mellomrom, linjeskift og måten tallene er skrevet på. Det kontrollerer ikke innholdet i dokumentet og endrer ikke formateringen.

Bruk [JSON-formater](/no/tools/json-formatter/) for å kontrollere et helt objekt eller en hel array og legge til innrykk. Med [Unicode-escaping og -avkoding](/no/tools/unicode-escape-unescape/) kan du vise bokstaver som Unicode-kodepunkter, for eksempel `U+00E9`.
