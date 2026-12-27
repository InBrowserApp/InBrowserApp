## Slik leser du en lcov.info-rapport

Åpne LCOV-tekstfilen fra en lokal testkjøring eller en CI-artefakt. Et JavaScript-prosjekt som bruker Istanbul kan for eksempel skrive den til `coverage/lcov.info`. Visningen leser filen i nettleseren uten å hente kildefiler. Søk etter en filbane eller vis bare filer med udekkede linjer. Kopier linjenumrene til en gjennomgangskommentar og åpne tilsvarende revisjon i editoren.

## Hva teller som en dekket linje?

En `SF:`-post starter en kildefil. I `DA:5,0` er det første tallet linjenummeret og det andre antall kjøringer: linje 5 ble aldri kjørt. Et positivt antall dekker linjen én gang, selv om testen kjørte den tusenvis av ganger. Området `5-6, 9` betyr at linje 5, 6 og 9 ble oversett.

Eksempelet dekker 3 av 6 linjer, 3 av 4 og 2 av 2 i tre filer. Samlet dekning er 8 ÷ 12 ≈ 66,67 %. Hver rapporterte linje har lik vekt. Gjennomsnittet av de tre filprosentene blir 75 % og overvurderer dekningen.

## Hvorfor kan resultatet avvike fra CI?

Bare linjer i `DA:`-poster telles; filer uten slike utelates. Gjentatte oppføringer for samme bane og linje telles én gang, og treff i hvilken som helst test teller som dekket. Ulike skrivemåter av baner holdes atskilt. Bruk én kilderevisjon; ulike versjoner eller kontrollsummer stopper beregningen.

Visningen inkluderer ikke funksjons- og grendekning. At en linje er kjørt, beviser ikke at alle betingelser er testet eller at testene besto. For å undersøke mislykkede og hoppede tester, åpne tilsvarende resultater i [JUnit XML-visningen](/no/tools/junit-xml-viewer/).
