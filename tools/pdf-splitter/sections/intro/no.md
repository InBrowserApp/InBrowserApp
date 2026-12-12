## Del en PDF i kapitler eller trekk ut valgte sider

Åpne en PDF og velg **Del etter bokmerker** for å dele en håndbok, rapport eller bok med bokmerker i separate kapittelfiler. Bruk **Sideområder** eller siderutenettet for å beholde bare noen få sider. Begge metodene kjører lokalt i nettleseren.

## Del en PDF etter bokmerker

1. Velg **Del etter bokmerker**. Start med nivå 1 for hovedkapitlene. Hvis PDF-en har nestede bokmerker, inkluderer nivå 2 både kapitler og underkapitler.
2. Kontroller filnavn og sideområder. Hver fil slutter rett før neste kapittel begynner. Tall først i filnavnene holder filene i siderekkefølge, også når titler gjentas.
3. Velg **Opprett ZIP** og deretter **Last ned ZIP** for å lagre de separate PDF-filene.

Hvis en rapport på 20 sider for eksempel har kapittelbokmerker på side 3, 8 og 15, inneholder ZIP-filen de innledende sidene 1–2 og tre kapitler på sidene 3–7, 8–14 og 15–20. Bokmerker på samme side gir bare én deling. Et bokmerke midt på en side starter kapitlet øverst på siden.

Direktelenker til sider utenfor hver resultatfil fjernes når sidene kopieres. En trykt innholdsfortegnelse trenger ikke å ha PDF-bokmerker. Eksterne lenker og bokmerker uten en målside hoppes over. For å angi egne kapittelstarter kan du legge til bokmerker i [PDF-bokmerkeredigering](../pdf-bookmark-editor/) eller angi områdene selv.

## Slik fungerer sideområder

Bruk kommaseparerte sidetall og inkluderende områder. `1-3,5,8-10` velger
sidene 1, 2, 3, 5, 8, 9 og 10. En side kan bare forekomme én gang i uttrykket,
og synkende områder som `7-4` avvises slik at rekkefølgen i utdataene forblir
tydelig og forutsigbar.

For én enkelt PDF som utdata kopieres de valgte sidene inn i ett nytt dokument i
rekkefølgen som vises av områdeuttrykket. For flere PDF-er som utdata holder
"én fil per område" hvert angitte segment samlet, mens "én fil per side"
oppretter en separat PDF for hver valgte side.

## Personvernmerknader

PDF-en behandles lokalt i nettleseren din og lastes ikke opp av dette verktøyet.
Genererte nedlastingslenker er midlertidige objekt-URL-er som bare finnes i den
gjeldende fanen. Se gjennom filene som blir resultatet før du deler dem, fordi
kopierte sider fortsatt kan inneholde innebygde metadata, merknader,
skjemaverdier eller skjult innhold fra originaldokumentet.

## Begrensninger

Krypterte, passordbeskyttede eller skadede PDF-er åpnes kanskje ikke i
PDF-biblioteket i nettleseren. Denne deleren kopierer sider inn i nye PDF-er,
men den er ikke et visuelt sladdingsverktøy og garanterer ikke fjerning av alle
dokumentmetadata. For juridisk sladding, reparasjon av tilgjengelighet eller
avansert optimalisering bør du bruke en dedikert PDF-redigerer etter deling.
