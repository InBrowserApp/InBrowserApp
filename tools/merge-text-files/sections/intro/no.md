## Slå sammen tekstfiler i rekkefølge

Velg to eller flere filer eller slipp dem sammen her. Legg til flere ved behov og flytt enkeltfiler opp eller ned. Sorter etter navn for å plassere `part2.txt` før `part10.txt`. Sjekk forhåndsvisningen og last ned én UTF-8-fil. Originalene endres ikke.

## Hvilket skilletegn bør jeg bruke?

- **Ny linje** starter neste fil på en ny linje. Hvis forrige tekst allerede slutter med linjeskift, legges ikke et ekstra til. Dette passer for daglige logger eller lister.
- **Tom linje** gir minst én tom linje mellom deler. Bruk det til notater eller Markdown-kapitler.
- **Ingen skilletegn** kobler teksten direkte. Filer med `sun` og `rise` blir for eksempel `sunrise`.

Slå på filnavn som overskrifter for å se kilden til hver del. Eksisterende linjeskift beholdes. Nye bruker LF. Med overskrifter starter hver på egen linje, også uten skilletegn.

## Tekstkoding og filgrenser

Legg til opptil 100 filer på til sammen 20 MiB. Bruk UTF-8 eller UTF-16 med byteordensmerke (BOM). Verktøyet fjerner innledende BOM fra hver fil og skriver UTF-8 uten BOM. For eldre kodinger, bruk først [tekstkodingskonverteren](/no/tools/text-encoding-converter/).

Verktøyet kombinerer ren tekst. For å beholde bare én overskrift når tabeller legges sammen, bruk [slå sammen CSV-filer](/no/tools/merge-csv-files/). For nummererte binærdeler, bruk [fildeler og -sammenføyer](/no/tools/file-splitter-joiner/).
