## Slik leser du en forvirringsmatrise

Velg klassen du vil oppdage som positiv, for eksempel søppelpost. Vanlig post er negativ. Radene viser faktisk klasse, kolonnene viser prediksjoner. Oppgi **antall** for én terskel og bruk 0 for utfall som ikke forekom.

Av 200 meldinger slapp filteret gjennom 90 vanlige meldinger korrekt (TN) og fanget 80 søppelmeldinger (TP). Det merket 10 vanlige feilaktig (FP) og overså 20 søppelmeldinger (FN).

Transponer tabellen hvis radene viser prediksjoner. Med negativ klasse først står `TN, FP` øverst og `FN, TP` nederst. Sjekk klasserekkefølgen før kopiering fra scikit-learn.

## Presisjon, sensitivitet og F1

- **Presisjon** viser hvor mange merkede meldinger som var søppelpost. `TP / (TP + FP)` gir 80 av 90, altså **88,89 %**.
- **Sensitivitet** (recall) viser hvor mye søppelpost filteret fant. `TP / (TP + FN)` gir 80 av 100, altså **80 %**.
- **F1** er det harmoniske gjennomsnittet av presisjon og sensitivitet når begge er positive. Formelen `2 × TP / (2 × TP + FP + FN)` gir **84,21 %**.

Prioriter presisjon når det er dyrt å blokkere viktig post, og sensitivitet når oversett søppelpost er verst. Bruk en egen matrise for hver terskel.

## Når nøyaktighet kan villede

Nøyaktighet er andelen riktige svar `(TP + TN) / total`. Hvis bare 1 % er søppelpost, får et filter som slipper gjennom alt 99 % nøyaktighet uten å finne søppelpost.

Spesifisitet er `TN / (TN + FP)` og falsk positiv rate er `FP / (TN + FP)`. Balansert nøyaktighet er gjennomsnittet av spesifisitet og sensitivitet og vekter klassene likt. Se hvordan grunnraten påvirker presisjonen med [Bayes-kalkulatoren](../bayes-theorem-calculator/).

En strek betyr at nevneren er null. Uten positive prediksjoner er presisjon udefinert. Finnes det faktiske positive tilfeller, er sensitivitet og F1 da null. Balansert nøyaktighet krever minst ett faktisk tilfelle i hver klasse.
