## Lag et teksturatlas av spritebilder i PNG

Åpne **Pakk spritebilder** og legg til separate stillbilder i PNG-format. Bildene kan ha forskjellige størrelser. Verktøyet plasserer bildene tett sammen i opprinnelig pikselstørrelse og beholder gjennomsiktighet og retning. Angi **Avstand mellom spritebilder (px)** for å la det være plass mellom bildene. Kontroller forhåndsvisningen og målene til atlaset.

## Del opp et spriteark etter rutenett eller koordinater

Åpne **Del opp arket** og velg et PNG-atlas. Velg **Rutenett** for like store celler og oppgi antall rader og kolonner. Ta med avstanden mellom cellene og den ytre margen som allerede finnes i bildet. Kontroller kantlinjene rundt rutene før du lagrer. Velg **Atlas-JSON** for et uregelmessig oppsett og legg til en fil med koordinatene for arket, for eksempel en fil som dette verktøyet har laget. Det støttede JSON Hash-formatet beskriver spritebilder uten rotasjon eller beskjæring.

## Lagre atlaset eller de enkelte PNG-filene

Velg **Last ned atlaset som ZIP** for å få atlaset i PNG sammen med JSON-filen. JSON-filen inneholder koordinater og mål i piksler, slik at en kompatibel spillmotor kan finne hvert spritebilde etter navn. **Last ned spritebildene som ZIP** lagrer én PNG-fil per rute. Filnavnene hentes fra JSON-filen eller følger rutenettets leserekkefølge. Verktøyet behandler statiske spriteark lokalt i nettleseren.
