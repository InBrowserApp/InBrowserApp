## Tegn et dependenstre for en setning

Bruk eksemplet, eller skriv inn en setning med mellomrom mellom alle token, også skilletegn. Velg **Bruk tokenene** for å begynne på en ny annotasjon. Hver rad representerer ett token. En pil går fra hodet til det avhengige leddet og viser hva relasjonen heter. Treet oppdateres mens du redigerer radene.

## Velg hode og dependensrelasjon

I eksemplet `She reads books .` er `reads` roten. Velg `reads` som hode for `She` og oppgi `nsubj` for subjektsrelasjonen. Velg også `reads` som hode for `books` og oppgi `obj` for objektsrelasjonen. Bruk `punct` for skilletegn. Et fullstendig grunntre har én rot. Fra hvert annet token kommer du frem til roten ved å følge kjeden av hoder.

## Gjenbruk et dependenstre i CoNLL-U eller SVG

Velg **Importer CoNLL-U** for å lime inn én annotert setning. Verktøyet oppdaterer kolonnene `HEAD` og `DEPREL` i ordradene og tar med resten av feltene og kommentarene i filen du laster ned. Velg **Last ned CoNLL-U** for å gjenbruke den ferdige annotasjonen eller **Last ned SVG** for å legge diagrammet inn i et øvingsark, en presentasjon eller et dokument. [Formatguiden til Universal Dependencies](https://universaldependencies.org/format.html) forklarer de ti kolonnene.
