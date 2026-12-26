## Eksporter TCX-treningsdata til Excel

Åpne en UTF-8 `.tcx`-aktivitet eller løype, kontroller forhåndsvisningen og last ned en UTF-8 CSV. Hvert sporpunkt blir én rad i filrekkefølge. Bruk runde- og spornumre til å gruppere målinger. Tidsstemplene beholder sine opprinnelige tidssoneforskyvninger. Registreringsintervallene kan variere, så bruk tidskolonnen i diagrammer.

## Slik leser du målingene

Bare kolonner med data vises. En innendørs sykkeløkt kan for eksempel ha `heart_rate_bpm` og `power_w` uten rute. En tom celle betyr at målingen mangler eller er ugyldig. Registrerte 0 W forblir null. Distanse og høyde er i meter og hastighet i meter per sekund.

Hastighet, watt og løpsfrekvens kommer fra Garmin TPX-utvidelser. CSV-filen holder løpsfrekvens atskilt fra tråkkfrekvens og viser opprinnelig antall per minutt. Noen enheter teller doble steg, så 85 kan tilsvare 170 steg per minutt.

## Hva forblir privat?

Behandlingen skjer i nettleseren. GPS-koordinater er slått av som standard. CSV-filen bruker engelske overskrifter og desimalpunktum og utelater navn, notater og rundesammendrag. Tider og sensormålinger kan likevel identifisere en økt. Åpne [TCX-viseren](../tcx-viewer/) for å se en rute. Bruk [FIT til CSV](../fit-to-csv-converter/) for en FIT-fil.
