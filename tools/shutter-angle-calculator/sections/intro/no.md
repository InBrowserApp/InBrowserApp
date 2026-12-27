## Konverter mellom lukkervinkel og lukkertid

Velg bildefrekvensen kameraet tar opp med. Skriv inn lukkervinkelen for å finne eksponeringstiden, eller velg lukkertid og skriv inn en brøk som `1/50` for å finne vinkelen. Sammenligningen viser hvordan du beholder samme vinkel når bildefrekvensen endres. Bruk nærmeste tilgjengelige kamerainnstilling og kontroller den faktiske vinkelen hvis den nøyaktige lukkertiden ikke finnes.

En roterende filmlukker eksponerer hvert bilde gjennom en åpning målt i grader. Digitale kameraer bruker samme konvensjon for å beskrive hvor stor del av bildeintervallet som samler lys.

- Eksponeringstid i sekunder = lukkervinkel ÷ (360 × bilder per sekund).
- Lukkervinkel = eksponeringstid i sekunder × bilder per sekund × 360.

Ved 24 bilder/s gir `1/50` s en vinkel på 172,8°. Ved 25 bilder/s gir samme lukkertid 180°. En vinkel på 360° dekker hele bildeintervallet og er øvre grense for denne beregningen. Kameraets sensoravlesning kan begrense den lengste tilgjengelige eksponeringen.

## Hva betyr 180°-regelen?

Ved 180° er lukkeren åpen i halve bildeintervallet. Ved 24 bilder/s er det `1/48` s, omtrent 20,83 ms; ved 60 bilder/s er det `1/120` s. Hvis du tar opp med 120 bilder/s og spiller av med 24 bilder/s for sakte film, bruker du **120 bilder/s** i kalkulatoren. En vinkel på 180° krever da `1/240` s.

En mindre vinkel reduserer bevegelsesuskarphet og slipper inn mindre lys. En større vinkel gir mer uskarphet ved samme bildefrekvens. 180°-regelen er et utgangspunkt. Test i det faktiske lyset, siden LED-dimming og nettdrevne lamper kan gi flimmer selv ved 180°.

## Brøkbaserte bildefrekvenser

Forhåndsinnstillingene 23,976, 29,97 og 59,94 bilder/s bruker henholdsvis `24000/1001`, `30000/1001` og `60000/1001` bilder/s. En egendefinert bildefrekvens bruker tallet du skriver inn. For eksempel gir 180° ved forhåndsinnstillingen 23,976 omtrent `1/47,952` s.

Bruk [SMPTE-tidskodekalkulatoren](/no/tools/timecode-calculator/) til å konvertere bildenummer til posisjoner på tidslinjen. Hvis bildet er for lyst med valgt lukkertid, viser [ND-filterkalkulatoren](/no/tools/nd-filter-calculator/) hvor mye lys filteret slipper gjennom.
