## Slik måler du filamentmating

Etter bytte av drivhjul eller ekstruder, kontroller hvor langt skriveren trekker filament når du ber om en kjent lengde. Les gjeldende E-steps per mm i Marlin eller `rotation_distance` i Klippers ekstruderkonfigurasjon. Hold utveksling og mikrosteg uendret under testen.

Følg skriverens prosedyre for langsom mating. Merk filamentet langt nok fra ekstruderinngangen til at merket forblir synlig. Mål fra inngangen til merket før og etter mating. Hvis du allerede kjenner lengden som ble matet, velg faktisk lengde. Mål inngående filament og ikke tråden som kommer ut av dysen.

Be for eksempel om 100 mm. Hvis merket går fra 120 mm til 24 mm, er faktisk mating `120 − 24 = 96 mm`. Det er 4 mm eller 4 % mindre enn ønsket.

## Hvorfor Marlin og Klipper korrigerer motsatt

- **Marlin** lagrer antall steg per millimeter. Multipliser gjeldende verdi med ønsket mating delt på faktisk mating. I eksempelet gir `93 × 100 / 96 = 96.875` steg per mm.
- **Klipper** bruker bevegelse per omdreining. Multipliser gjeldende verdi med faktisk mating delt på ønsket mating. Her gir `22.68 × 96 / 100 = 21.7728`. Avrundet til tre desimaler er den nye verdien `21.773`.

Kalkulatoren kopierer bare tallet med desimalpunkt og kobler seg aldri til skriveren. Følg fastvaredokumentasjonen for å bruke innstillingen og teste igjen. Se [Klippers veiledning for rotasjonsavstand](https://www.klipper3d.org/Rotation_Distance.html).

## Når bør målingen gjentas?

Hvis målingene varierer, sjekk glidende tannhjul, motstand fra spolen eller delvis tilstopping før justering. Jevn mating kan likevel gi dårlige utskrifter hvis slicerens flytmultiplikator er feil eller hotenden ikke smelter filament raskt nok. Kontroller [volumetrisk flyt](/no/tools/3d-printing-flow-rate-calculator/) separat. Før neste utskrift kan du [anslå gjenværende filament](/no/tools/remaining-filament-calculator/).
