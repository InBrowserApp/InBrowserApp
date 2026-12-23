## Gjør en GIF raskere eller langsommere

Åpne en animert GIF eller prøv den sprettende ballen. Velg hastighet eller flytt glidebryteren. Velg **Spill av** for forhåndsvisning. En hastighetsendring stopper forhåndsvisningen, slik at du kan starte på første bilderamme igjen. Ved 1× ser du originalen. Last ned den nye GIF-en når tiden passer.

Bruk 0,5× for å gi seerne mer tid til å lese et skjermopptak. En animasjon på tre sekunder tar da omtrent seks sekunder. Ved 2× tar den omtrent 1,5 sekunder. Tidene gjelder én gjennomspilling, uansett antall gjentakelser.

## Hvorfor kan varigheten avvike?

GIF lagrer forsinkelser i trinn på 10 ms. Verktøyet deler hver bilderammes forsinkelse på hastigheten, bruker grensene og avrunder den løpende summen til nærmeste 10 ms. Dermed fordeles avrundingen mellom rammene. Ved 2× blir to påfølgende rammer på 50 ms i starten til 30 ms og 20 ms, slik at summen på 50 ms bevares.

Mange nettlesere viser rammer med manglende forsinkelse eller under 20 ms i omtrent 100 ms. Verktøyet bruker dette anslaget. Justerte forsinkelser ligger mellom 20 ms og 655,35 sekunder. En GIF som allerede har 20 ms per ramme kan ikke spilles raskere her. Faktisk avspilling kan variere mellom visningsprogrammer.

## Hva beholdes i filen?

Verktøyet endrer tidene uten å kode bildene på nytt. Rekkefølge, dimensjoner, farger, gjennomsiktighet, løkkeinnstillinger og innebygde metadata beholdes. Filstørrelsen endres vanligvis lite. For å redusere den, bruk [GIF-komprimering](/no/tools/gif-compressor/) eller [endre GIF-størrelsen](/no/tools/gif-resizer/).

Behandlingen skjer i denne nettleseren. Velg en animert GIF på opptil 25 MB og 500 rammer. Hver side kan være opptil 4096 piksler. Bredde ganger høyde ganger antall rammer må ikke overstige 100 millioner piksler.
