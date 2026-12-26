## Slik kontrollerer du om skrifter er innebygd i en PDF

Velg en PDF for å se skriftressursene. Kontroller først oppføringer merket **Ikke innebygd**. Hvis trykkeriet krever innebygde skrifter, åpner du kildedokumentet, velger en skrift som tillater innebygging og eksporterer PDF-filen på nytt med innebygging aktivert. Kontroller den nye filen før du sender den.

Søk etter skriftnavn for å avgrense rapporten. Kopiering omfatter alle treff, også dem som ikke vises i listen. Sidetallene starter på 1, inkludert forsiden. Ulike skriftressurser kan ha samme navn og ulik status for innebygging.

## Hva betyr skriftopplysningene?

- **Innebygd** betyr at PDF-filen inneholder en skriftprogramstrøm eller glyfdefinisjoner for en Type 3-skrift. Det garanterer ikke at alle glyfer virker. Selv en standardskrift som Helvetica kan bli erstattet når den ikke er innebygd.
- Et **delsettsprefiks** som `ABCDEF+` i `ABCDEF+MyFont` antyder at eksporten bare tok med utvalgte glyfer. Et delsett kan være innebygd. Navnet alene viser ikke hvilke glyfer som finnes.
- **ToUnicode** angir en eksplisitt kobling fra tegnkoder til Unicode-tekst. Uten den kan kopiering likevel fungere via andre kodinger. Prøv å [trekke ut tekst](../pdf-text-extractor/) for å kontrollere resultatet.

## Hvorfor kan listen avvike fra den utskrevne siden?

Kontrollen følger sideressurser og nestede Form XObjects. En delt ressurs kan være oppført på sider der den aldri tegnes. Verktøyet søker ikke i annotasjoners utseende eller mønstre. Skannede sider og bokstaver som er gjort om til konturer, kan mangle skriftressurser helt.

Bruk [PDF-kontrollen for utfall](../pdf-bleed-checker/) for skjæremål eller [valider PDF/A](../validate-pdfa/) for arkiveringskrav. En skriftliste alene bekrefter ikke at filen er trykklar eller oppfyller en standard.
