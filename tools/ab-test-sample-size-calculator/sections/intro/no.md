## Hvor mange besøkende trenger en A/B-test?

Bruk en nylig konverteringsrate for A. For B skriver du inn raten som tilsvarer den minste endringen det er verdt å oppdage. Hvis 10 % av de besøkende registrerer seg og en relativ økning på 20 % ville rettferdiggjøre en utrulling, skriver du inn 10 og 12. Minste påvisbare effekt (MDE) er **2 prosentpoeng**. Et lavere mål fungerer også.

Med 5 % signifikans og 80 % styrke trenger dette eksemplet omtrent **3 841 besøkende per variant**, eller 7 682 totalt. Med 1 000 nye kvalifiserte besøkende daglig på tvers av begge variantene bør du beregne minst 8 dager til inkludering. Tell hver besøkende bare én gang. La daglig trafikk stå tomt hvis du bare trenger utvalgsstørrelsen.

## Hva styrke og signifikans betyr

Med 80 % styrke ville omtrent 80 av 100 sammenlignbare tester oppdage en forskjell hvis de faktiske ratene tilsvarte de to innlagte verdiene. Et signifikansnivå på 5 % betyr omtrent 5 falske positive av 100 tester når ratene er like. Høyere styrke, lavere signifikansnivå eller et ønske om å oppdage en mindre endring krever mer trafikk.

Beregningen forutsetter ett binært utfall per uavhengig besøkende, tilfeldig fordeling i like store grupper og en fast utvalgsstørrelse. Gi besøkende tid til å konvertere etter inkludering og ta hensyn til ukentlige trafikkmønstre. Gjentatt kontroll av resultater og stopp ved den første lave p-verdien øker andelen falske positive. Bruk [signifikanskalkulatoren for A/B-tester](../ab-test-significance-calculator/) etter at de planlagte observasjonene er samlet inn.

## Formel for utvalgsstørrelse for to andeler

La `a` og `b` være de to ratene som andeler og `m = (a + b) / 2`. Rund følgende uttrykk opp til et helt antall besøkende for hver variant.

`n = ((z₁ √(2m(1−m)) + z₂ √(a(1−a) + b(1−b))) / (b−a))²`

Kvantilene i standard normalfordeling tas ved `1 − α/2` for z₁ og ved ønsket styrke for z₂. Denne tosidige normaltilnærmingen bruker ikke kontinuitetskorreksjon. Hvis det forventes færre enn 10 konverteringer eller ikke-konverteringer i en gruppe, vises ikke estimatet. For presisjonen til én enkelt andel i en undersøkelse, bruk [utvalgsstørrelseskalkulatoren for undersøkelser](../survey-sample-size-calculator/).
