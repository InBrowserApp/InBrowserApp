## Konverter en datokolonne til YYYY-MM-DD

Kopier én datokolonne uten overskrift fra regnearket. Lim den inn her, velg inndatarekkefølge og velg `YYYY-MM-DD` for ISO 8601-datoer. Med dagen først blir `9/2/2024` for eksempel `2024-02-09`. Tomme rader beholdes, slik at du kan lime resultatene ved siden av kildekolonnen.

Sett målcellene til ren tekst før innliming for å bevare nøyaktig format og innledende nuller. Du kan også laste ned datoene som TXT. Konverteringen skjer i nettleseren.

## Betyr 03/04/2026 mars eller april?

Med `DD/MM/YYYY` er datoen 3. april. Med `MM/DD/YYYY` er den 4. mars. Automatisk modus kontrollerer hver rad separat og ber deg velge rekkefølge når begge tolkninger er mulige. En skråstrek alene viser ikke hvilken konvensjon avsenderen brukte.

For åtte sifre uten skilletegn må du velge rekkefølgen eksplisitt. For eksempel er `20240229` med år først 29. februar 2024. Samme dag i 2023 er ugyldig. Årene går fra `0001` til `9999` i den gregorianske kalenderen. Verktøyet endrer skrivemåten uten å forskyve datoer mellom tidssoner.

## Hvilke datoer kan jeg lime inn?

Bruk numeriske datoer uten klokkeslett. For en verdi som `45292` bruker du [Excel-datokonvertereren](../excel-date-converter/). For sekunder eller millisekunder siden 1970 bruker du [Unix-tidsstempelkonvertereren](../unix-timestamp-converter/). For en ny datoperiode kan du prøve [datolistegeneratoren](../date-list-generator/).
