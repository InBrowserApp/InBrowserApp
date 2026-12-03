## Slik henter du data fra et bilde av et diagram

Digitaliser diagrammet når en forskningsartikkel viser et XY-diagram uten at de underliggende dataene er tilgjengelige. Verktøyet beregner omtrentlige X- og Y-verdier for punktene du velger i et linje- eller spredningsdiagram. Bruk verdiene til å gjenskape en figur, sammenligne resultater eller kontrollere en modell.

1. Åpne et bilde eller skjermbilde av ett diagram med lesbare akseetiketter. Hvis figuren ligger i en PDF, tar du et skjermbilde der begge aksene er med.
2. Velg lineær eller logaritmisk skala for hver akse. Marker X1 og X2 på den vannrette aksen og Y1 og Y2 på den loddrette aksen. Skriv inn tallet som står ved hver skalastrek. Velg skalastreker med god avstand for å få mer presise verdier.
3. Velg **Registrer punkter**. Klikk midt på et punkt, eller følg linjen med den avstanden mellom punktene du trenger. Zoom inn der punktene ligger tett, og fjern feilplasserte punkter fra tabellen.
4. Velg **Last ned CSV**. Filen inneholder kolonnene `x` og `y`, med punktene i den rekkefølgen du valgte dem. Noter enhetene på aksene og hvor figuren kommer fra, så du har det klart når du bruker dataene videre.

## Slik kjenner du igjen en logaritmisk akse

Hvis verdier som 0, 10, 20 og 30 står med like stor avstand, er skalaen lineær. Hvis 1, 10, 100 og 1000 står med like stor avstand, er skalaen logaritmisk. Skriv inn tallet som står ved aksen, for eksempel 100, når du kalibrerer. På en logaritmisk akse er verdien halvveis mellom 10 og 100 rundt 31,6. Du kan kombinere ulike skalaer, for eksempel en lineær X-akse og en logaritmisk Y-akse.

## Hva påvirker nøyaktigheten til de digitaliserte punktene?

Bruk et skarpt bilde og plasser kalibreringsmerkene midt på skalastreker som ligger langt fra hverandre. Velg et kryss i rutenettet med kjente verdier for å kontrollere kalibreringen. Fjern kontrollpunktet før du eksporterer. Bruk en egen CSV-fil for hver dataserie hvis punkter eller linjer overlapper. Verdiene er anslag basert på det som er synlig i figuren. Bildeoppløsning, linjetykkelse og hvor du klikker, avgjør hvor nær anslagene ligger de opprinnelige måleverdiene.
