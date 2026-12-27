## Slik leser du en JUnit XML-rapport

Last ned XML-artefakten fra CI-jobben eller velg en lokal testrapport. Maven Surefire skriver for eksempel ofte `TEST-*.xml` under `target/surefire-reports`. Med pytest kjører du `pytest --junitxml=report.xml` og åpner filen som opprettes. Velg én UTF-8-rapport om gangen.

Velg et statusantall for å filtrere resultatene. Søk etter testnavn, klasse eller suite. Utvid et tilfelle med detaljer for å se melding, stakkspor eller innfanget utdata. Kopier bare det du trenger, og sjekk logger for hemmeligheter før deling.

## Hva betyr teststatusene?

Visningen leser `testcase`-elementer under én `testsuite` eller en `testsuites`-samling, inkludert nestede suiter. Et tilfelle kalt `test_total` med `<failure message="Expected 42"/>` teller for eksempel som én mislykket test. En `time`-verdi på `0.25` betyr et kvart sekund.

- `failure` angir vanligvis en påstand som ikke ble oppfylt.
- `error` angir ofte et uventet unntak eller et oppsettsproblem.
- `skipped` markerer en test som ikke ble kjørt.
- Et tilfelle uten noen av disse tre underelementene regnes som bestått. Hvis flere finnes, prioriteres error, så failure, deretter skipped.

## Hvorfor kan totalsummen avvike fra CI-dashbordet?

Antall kommer fra tilfellene i denne filen, ikke totalene i suiteattributtene. Dupliserte navn telles separat. Et CI-dashbord kan slå sammen flere filer eller gruppere nye forsøk. Kjørerspesifikke statusattributter og utvidelser for nye forsøk tolkes ikke. Bare utdata knyttet direkte til et tilfelle vises. En rapport med bare suitetotaler har ingen individuelle resultater å vise.

For å søke i en separat konsollogg, bruk [tekstloggvisningen](/no/tools/text-log-viewer/). For XML-strukturen, bruk [XML til JSON](/no/tools/xml-to-json-converter/).
