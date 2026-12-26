## Lag en typografisk skala for en nettside

Ta utgangspunkt i skriftstørrelsen på brødteksten. Prøv faktoren 1,125 for liten forskjell mellom etiketter og avsnitt eller 1,25 for tydeligere forskjell mellom overskrifter. Velg antall trinn over og under grunnstørrelsen. Skriv inn en faktisk overskrift og sammenlign størrelsene med skriftene som er tilgjengelige i nettleseren.

## Slik virker skaleringsfaktoren

For hvert trinn opp ganger du størrelsen med faktoren. For hvert trinn ned deler du på den. Formelen er `size = base × ratio^step`. Med 16 px som grunnstørrelse og faktor 1,25 blir de to neste størrelsene 20 px og 25 px. Ett trinn ned gir 12,8 px. Sjekk at liten tekst er leselig med den planlagte zoomen.

## Bruk CSS-variablene

Skriftstørrelsen på rotelementet html kan avvike fra grunnstørrelsen på brødteksten. Når roten er 16 px, tilsvarer 20 px `1.25rem`. Endrer du roten til 20 px, tilsvarer de samme 20 px `1rem`. Sammenlign enkeltverdier med [Omregner for PX, REM og EM](../px-rem-em-converter/).

Lim inn blokken `:root` i stilarket. Bruk `font-size: var(--step-0);` for brødtekst og `font-size: var(--step-2);` for en overskrift hvis skalaen har dette trinnet. Negative trinn får navn som `--step--1`. Variablene endrer ikke skriftstørrelsen på roten. Bruk [CSS clamp()-kalkulator](../css-clamp-calculator/) til å interpolere mellom to størrelser hvis overskriften skal vokse med bredden på visningsområdet.
