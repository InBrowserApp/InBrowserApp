## Fra bøyd detalj til flatt emne

Bruk kalkulatoren for én bøy med konstant innvendig radius. Angi platetykkelsen og den ferdige innvendige radiusen i samme enhet. Bøyevinkelen angir dreiningen fra flat stilling. Hvis tegningen viser innvendig vinkel, trekker du den fra 180°.

Forleng de to ytterflatene til deres tenkte skjæringspunkt for å finne utbrettet lengde. Mål A og B fra hjørnet til hver ende. Hvis du allerede kjenner de rette lengdene frem til tangeringspunktene, legger du bøyetillegget direkte til disse lengdene.

## Bøyetillegg og bøyefradrag

Det nøytrale sjiktet beholder lengden under bøying. K-faktoren er avstanden fra innsiden til dette sjiktet delt på platetykkelsen. Med tykkelse T, innvendig radius R og bøyevinkel θ i radianer er buelengden langs sjiktet **bøyetillegget**.

- Bøyetillegg `BA = θ × (R + K × T)`
- Ytre tilbakesett per ben `S = (R + T) × tan(θ / 2)`
- Bøyefradrag `BD = 2 × S − BA`
- Utbrettet lengde `L = A + B − BD`

For en bøy på 90° i 2 mm plate med innvendig radius på 3 mm og K = 0,4 er bøyetillegget 5,969 mm og hvert tilbakesett 5 mm. Trekk bøyefradraget på 4,031 mm én gang fra summen av yttermålene på 50 mm og 30 mm. Det flate emnet er 75,969 mm langt.

## Velg en K-faktor

Startverdien 0,4 er et eksempel. Materiale, verktøy og formingsmetode påvirker resultatet. Bruk verkstedets bøyetabell eller kontroller et prøvestykke før du skjærer en serie. Et ben som er kortere enn tilbakesettet, når ikke tangeringspunktet. Verktøyet kan kreve et lengre ben.

Modellen omfatter ikke falser eller flere bøyer. Når du kjenner lengden på emnet, kan du anslå [metallvekten](../metal-weight-calculator/) eller planlegge gjentatte kutt med [kappelisteoptimaliseringen](../linear-cut-list-optimizer/).
