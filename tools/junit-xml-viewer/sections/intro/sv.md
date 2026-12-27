## Så läser du en JUnit XML-rapport

Ladda ner XML-artefakten från CI-jobbet eller välj en lokal testrapport. Maven Surefire skriver till exempel ofta `TEST-*.xml` under `target/surefire-reports`. Med pytest kör du `pytest --junitxml=report.xml` och öppnar filen som skapas. Välj en UTF-8-rapport åt gången.

Välj ett statusantal för att filtrera resultaten. Sök efter testnamn, klass eller svit. Expandera ett fall med detaljer för att granska meddelande, stackspårning eller infångad utdata. Kopiera bara det du behöver och kontrollera loggar efter hemligheter före delning.

## Vad betyder teststatusarna?

Visaren läser `testcase`-element under en enda `testsuite` eller en `testsuites`-samling, inklusive nästlade sviter. Ett fall med namnet `test_total` och `<failure message="Expected 42"/>` räknas exempelvis som ett misslyckat test. Ett `time`-värde på `0.25` betyder en kvarts sekund.

- `failure` anger vanligen ett påstående som inte uppfylldes.
- `error` anger ofta ett oväntat undantag eller ett installationsproblem.
- `skipped` markerar ett test som inte kördes.
- Ett fall utan något av dessa tre barnelement räknas som godkänt. Om flera finns gäller error före failure, därefter skipped.

## Varför kan totalsumman skilja sig från CI-panelen?

Antalen kommer från fallen i filen, inte från sviternas totalattribut. Dubbla namn räknas separat. En CI-panel kan slå ihop flera filer eller gruppera omkörningar. Körarspecifika statusattribut och omkörningstillägg tolkas inte. Endast utdata direkt knuten till ett fall visas. En rapport med bara svitsummor har inga enskilda resultat att visa.

För att söka i en separat konsollogg, använd [textloggvisaren](/sv/tools/text-log-viewer/). För XML-strukturen, använd [XML till JSON](/sv/tools/xml-to-json-converter/).
