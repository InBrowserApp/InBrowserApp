## Slik beregner du opsjonsgevinst ved forfall

Velg en kjøps- eller salgsopsjon og om du kjøpte eller solgte den for å åpne en posisjon. Oppgi innløsningskurs, premie per aksje og en mulig aksjekurs ved forfall i samme valuta. Kontroller kontraktstørrelsen hos megleren. En standard amerikansk aksjeopsjon omfatter vanligvis 100 aksjer. Bruk denne kalkulatoren bare dersom antallet leverte aksjer samsvarer med multiplikatorene for både innløsningskursen og premien. Ikke-standardiserte justerte kontrakter er utelatt.

Du kjøper for eksempel én kjøpsopsjon med innløsningskurs 100 og premie 4 per aksje. Med 100 aksjer per kontrakt betaler du **400**. Hvis aksjen ender på 110, er opsjonen verdt 10 per aksje. Etter premien er gevinsten **600**. Ved 102 har opsjonen fortsatt verdi, men du taper **200**. Nullresultat oppnås ved aksjekurs **104**.

## Formler for kjøps- og salgsopsjoner

La `S` være aksjekursen ved forfall, `K` innløsningskursen og `P` premien per aksje. Multipliser resultatet per aksje med antall kontrakter og antall aksjer per kontrakt.

- **Kjøpt kjøpsopsjon**: gevinst per aksje `max(S − K, 0) − P`. Nullpunkt: `K + P`.
- **Kjøpt salgsopsjon**: gevinst per aksje `max(K − S, 0) − P`. Nullpunkt: `K − P`. Hvis premien overstiger innløsningskursen, gir ingen ikke-negativ aksjekurs nullresultat.
- **Solgte posisjoner** snur fortegnet på kjøperens gevinst. Selgeren mottar premien og påtar seg plikt til å levere eller kjøpe aksjer ved tildeling.

## Hva begrenser gevinsten eller tapet?

En kjøper kan tape hele premien. En aksje kan falle til null, noe som begrenser gevinsten for kjøperen av en salgsopsjon og tapet for selgeren. En aksje har ingen fast øvre kursgrense, så en selger av en udekket kjøpsopsjon kan få et ubegrenset tap. Grafen viser et begrenset intervall av aksjekurser.

Beregningen forutsetter én opsjonsposisjon som holdes til forfall. Finansiering, handelskostnader, skatt og motregnende aksjebeholdning er utelatt. Før forfall påvirker også gjenstående tid og volatilitet opsjonsprisen. For en separat aksjeposisjon kan du bruke [kalkulatoren for aksjegevinst](../stock-profit-calculator/). For å se gevinst i forhold til investert beløp kan du prøve [ROI-kalkulatoren](../roi-calculator/).
