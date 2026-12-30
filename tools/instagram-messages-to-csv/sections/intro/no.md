## Eksporter Instagram-meldinger til CSV

Åpne **Din informasjon og tillatelser** i Kontosenter og be om eksport til enheten for ønsket Instagram-profil. Velg meldinger, kontroller datointervallet og velg **JSON**. En HTML-nedlasting kan ikke konverteres her.

Åpne ZIP-filen eller pakk den ut og velg de nummererte filene for én samtale samlet. Se etter en sti som `messages/inbox/alex_123/message_1.json`. Ta med `message_2.json` og senere deler hvis de finnes. Unngå overlappende eksporter fordi duplikater beholdes.

## Hva inneholder hver rad?

Én melding blir én rad. For eksempel blir `timestamp_ms` med `1704067200000` til `2024-01-01T00:00:00.000Z`. Sorter UTC-kolonnen etter tid. Filtrer etter samtale eller kildefil for å skille chatter med samme tittel.

Et bilde kan ha tom melding og en sti i mediekolonnen. Delte lenker og mediestier forblir tekst. Behold originalarkivet for selve filene. Poster uten brukbar avsender eller tidsstempel telles separat. Konvertereren kan ikke gjenopprette slettede meldinger.

## Kontroller forhåndsvisningen før deling

Noen eksporter lagrer UTF-8-byte som Latin-1-tegn. Hvis du ser `cafÃ©` i stedet for `café`, slå på tekstreparasjon. La den være av for å beholde originalstrengene. UTF-8-CSV-filen setter felt i anførselstegn og legger apostrof foran mulige regnearkformler.

Konverteringen skjer lokalt. Fjern private opplysninger med [CSV-kolonnesladding](../csv-column-redactor/) før deling. For å sammenligne kontoer du følger, bruk [Instagram-følgersjekken](../instagram-followers-checker/).
