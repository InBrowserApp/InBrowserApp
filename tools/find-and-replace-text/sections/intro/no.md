## Slik erstatter du alle forekomster

Lim inn originalteksten og skriv inn et ord, en frase eller flere linjer i **Finn**. Skriv den nye teksten i **Erstatt med**. Antall treff og resultatet oppdateres mens du skriver. Kontroller forhåndsvisningen og kopier resultatet. Originalteksten blir stående mens du prøver ulike erstatninger.

- **Oppdater lenker.** Finn `old.example` og erstatt det med `new.example` for å endre domenet i en URL-liste uten å endre stiene. Punktum samsvarer bare med punktum.
- **Fjern en gjentatt etikett.** Finn `TODO: ` inkludert mellomrommet og la erstatningen stå tom. Ta også med linjeskiftet hvis du vil fjerne en hel linje og skilletegnet.
- **Sett inn en pris.** Erstatt `[price]` med `$10`. Klammer og dollartegn er vanlige tegn. Trykk Enter i feltet for å sette inn et linjeskift.

## Hvilke treff endres?

**Skill mellom store og små bokstaver** er på som standard. Slå det av for å erstatte både `Blue` og `blue`. Treff kan finnes inne i lengre ord, så søk etter `blue` finner også starten på `blueberry`. Søket går fra venstre mot høyre uten overlapp. Å erstatte `aa` med `X` i `aaa` gir `Xa`. Verktøyet søker aldri i den innsatte teksten på nytt.

For hele ord, mønstre eller fangstgrupper, bruk [regex-tester og erstatter](/no/tools/regex-tester-replacer/). For å se endringer side ved side kan du sammenligne originalen og resultatet i [tekstsammenligning](/no/tools/text-diff/).
