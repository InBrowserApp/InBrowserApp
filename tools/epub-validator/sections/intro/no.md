## Kontroller en EPUB før du deler eller publiserer den

Velg en `.epub`-fil eller dra den til filvelgeren for å kontrollere struktur og innhold i nettleseren. Verktøyet støtter EPUB 2 og EPUB 3 og sjekker ZIP-beholderen, metadataene i pakken, leserekkefølgen, navigasjonen og henvisninger til ressurser som bilder. Du kan kontrollere et upublisert manus uten å laste opp e-boken.

## Les valideringsrapporten

Gå først gjennom kritiske feil og andre feil, og se deretter på advarslene. Hver melding har en kode og en beskrivelse. Hvis verktøyet kan fastslå hvor problemet ligger, viser det også fil, linje og kolonne. Detaljene i meldingene er på engelsk. Hvis rapporten for eksempel viser til en bildereferanse i `chapter.xhtml`, kan du gå rett til kapittelet og sjekke filbanen til bildet.

Last ned hele JSON-rapporten for å dele den med en redaktør eller ta vare på dokumentasjon fra kontrollen. Når du har gjort rettelsene i e-bokredigereren, velger du **Kontroller en annen EPUB** for å sjekke den oppdaterte utgaven.

## Gjør en EPUB klar til distribusjon

En rapport uten feil eller advarsler er en god første sjekk. Verktøyet bruker EPUBCheck-TS, en implementasjon som kjører i nettleseren. Bruk [W3Cs offisielle EPUBCheck](https://www.w3.org/publishing/epubcheck/) for å kontrollere formelt at filen følger spesifikasjonen, og undersøk kravene hos distributøren din. Valideringen gjelder EPUB-formatet. Åpne boken i en [EPUB-leser](/{guide.stem}/tools/epub-reader/) for å se over layouten og leserekkefølgen, og kontroller tilgjengeligheten separat.
