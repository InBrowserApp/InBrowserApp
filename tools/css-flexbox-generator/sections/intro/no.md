## Sentrer elementer med CSS Flexbox

Velg det sentrerte eksemplet og kopier CSS-en. Gi foreldreelementet klassen `.container` eller erstatt selektoren med din egen. De direkte barna blir flex-elementer. For å sentrere et innloggingsskjema loddrett kan du gi foreldreelementet ekstra høyde, for eksempel `min-height: 100dvh` for full skjerm.

Med `flex-direction: row` i vannrett skriveretning fordeler `justify-content` plassen vannrett og `align-items` plasserer elementene loddrett. Bytt til `column`, så bytter aksene plass. Starten på en rad følger dokumentets tekstretning. Når en rad snus, endres den visuelle rekkefølgen, mens tastaturnavigasjonen følger dokumentrekkefølgen.

## Fordel en verktøylinje eller bryt etiketter

For en verktøylinje med to grupper skyver `space-between` dem til hver sin ende når det er plass. Et `gap` på 12px holder minst 12 piksler mellom naboelementer. Det legger ikke til innvendig marg rundt beholderen. Hvis barna vokser og fyller all plassen, kan en endring av `justify-content` være uten synlig effekt.

Prøv eksemplet med linjebryting og endre antall elementer. Med `flex-wrap: wrap` flyttes elementer til en ny linje når de ikke lenger får plass. Bruk `align-content` til å plassere linjene som en gruppe når det er ekstra plass på tvers av linjene. Det har ingen effekt med `nowrap`.

Hver flex-linje fordeler plassen uavhengig. Hvis kort må stå på linje i kolonner over flere rader, prøv [CSS Grid-generatoren](/no/tools/css-grid-generator/).
