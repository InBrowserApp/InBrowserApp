## Beregn standardavvik og persentiler

Lim inn en liste med observasjoner i **Datasett**. Bruk én verdi per linje når du kopierer en kolonne fra et regneark, slik at tusenskilletegnene beholdes. Skill verdier uten tusenskilletegn med mellomrom eller semikolon. Behold minustegnet for negative verdier. Velg **Utvalg** eller **Populasjon**, og oppgi en persentil mellom 0 og 100.

Oppgi for eksempel de fem verdiene `2`, `4`, `6`, `8` og `10`. Både gjennomsnittet og medianen er `6`. Utvalgsvariansen er `10` og utvalgets standardavvik er omtrent `3,1623`. Velger du **Populasjon**, er variansen `8` og standardavviket omtrent `2,8284`. Den 90. persentilen er `9,2` i begge tilfeller.

## Standardavvik for utvalg og populasjon

Standardavviket måler spredningen rundt gjennomsnittet i samme enhet som de opprinnelige dataene. Variansen er standardavviket opphøyd i andre. For å beregne populasjonsvariansen deler du summen av de kvadrerte avvikene på antall verdier `n`. Del på `n − 1` for å anslå populasjonsvariansen fra et utvalg. Standardavviket er kvadratroten av variansen. En populasjon med bare én observasjon har standardavvik på null. Det trengs minst to observasjoner for å beregne standardavviket i et utvalg.

## Slik beregnes persentilen

Kalkulatoren sorterer verdiene og finner posisjonen `(n − 1) × p/100`, der første posisjon er 0 og `p` er den valgte persentilen. Hvis posisjonen ligger mellom to verdier, bruker kalkulatoren lineær interpolasjon. I eksempelet ligger den 90. persentilen på posisjon `3,6`, som er 60 % av veien fra `8` til `10`. Det gir `9,2`. Den minste verdien, medianen og den største verdien tilsvarer henholdsvis den 0., 50. og 100. persentilen. Andre metoder kan gi andre persentiler, særlig i små datasett.
