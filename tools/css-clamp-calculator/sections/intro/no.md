## Lag en flytende CSS-størrelse

Angi to bredder på visningsområdet og ønsket størrelse ved hver bredde. Sett for eksempel en overskrift til `16px` ved en bredde på `320px` og `32px` ved `1280px`. Kopier `clamp()`-uttrykket til en CSS-egenskap som tar en lengdeverdi, for eksempel `font-size`, `padding` eller `gap`.

## Slik fungerer clamp()-uttrykket

Funksjonen tar en minsteverdi, en foretrukket verdi og en størsteverdi. Den foretrukne verdien kombinerer en fast del med en del i `vw` for å beregne størrelsen mellom de to endepunktene. Utenfor intervallet blir størrelsen stående på verdien ved nærmeste endepunkt. Hvis størrelsen skal avta når visningsområdet blir bredere, velger du en mindre størrelse ved sluttpunktet. Det minste tallet står fortsatt først blant CSS-argumentene.

## Velg px eller rem

Bruk `px` hvis du vil uttrykke begge grensene i piksler. Velg `rem` hvis grensene skal avhenge av skriftstørrelsen for rotelementet, og oppgi størrelsen nettstedet ditt bruker. Med `16px` som skriftstørrelse for rotelementet tilsvarer `24px` nøyaktig `1.5rem`. Hvis skriftstørrelsen for rotelementet endres, kan både de faktiske størrelsene og grensene for bredden endres i et uttrykk som bruker rem.

## Sjekk resultatet ved flere bredder

Bruk glidebryteren i forhåndsvisningen eller skriv inn en bredde for å sjekke den beregnede størrelsen i piksler. Sammenlign begge endepunktene og en bredde mellom dem. Forhåndsvisningen bruker skriftstørrelsen du har valgt for rotelementet. Hvis uttrykket skal brukes på tekst, tester du det på siden din ved ulike bredder og zoomnivåer.
