## Eksporter Google Keep-notater med Google Takeout

Fjern valget av alle produkter i Google Takeout, velg Keep og be om en ZIP-eksport. Last ned arkivet og åpne det her. Du kan også velge enkeltstående JSON-filer fra den utpakkede Keep-mappen. ZIP er det beste valget når notatene inneholder bilder eller taleopptak.

Søk etter tittel for å sjekke et notat, og kopier deretter Markdown eller last ned en `.md`-fil. Last ned ZIP-filen for hele utvalget. Søket endrer bare forhåndsvisningen. Filene behandles lokalt i nettleseren.

## Hva Markdown-filene inneholder

Hvert notat får et nummerert filnavn slik at notater med samme tittel holdes atskilt. Tittelen blir en overskrift. Et avkrysset punkt blir `- [x] Pakke` og et ikke avkrysset punkt blir `- [ ] Pakke`. Sjekklisten beholder rekkefølgen fra JSON-eksporten. Etiketter, tilgjengelige datoer i UTC og status som festet eller arkivert vises i YAML-metadataene.

Arkiverte notater er inkludert. Notater i papirkurven og uleselige oppføringer hoppes over. Konvertereren bruker ren tekst og sjekklistedata. Formatering, påminnelser, samarbeidspartnere og delingstillatelser overføres ikke.

## Flytt filene til Obsidian

Pakk ut den nedlastede ZIP-filen i en mappe i hvelvet ditt. Behold mappen `media` ved siden av Markdown-filene slik at relative lenker virker. Bilder og lydopptak som støttes må ligge i samme arkivmappe som notatet sitt. En enkeltstående JSON-fil inneholder henvisninger til vedlegg, men ikke innholdet deres.

Kontroller antallene før du sletter originalene. Hvis vedlegg mangler, kan du se etter dem i de andre delene av Takeout-eksporten. Etter at du har omorganisert mapper kan du bruke [kontrollen av lokale Markdown-lenker](../markdown-local-link-checker/) eller [Markdown-forhåndsviseren](../markdown-previewer/) for å undersøke et notat.
