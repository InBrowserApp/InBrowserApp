## Eksporter treningsmålinger fra en FIT-fil

Åpne en `.fit`-aktivitet eller løype fra en Garmin-klokke, sykkelcomputer eller treningsapp. Kontroller forhåndsvisningen og last ned en UTF-8 CSV for Excel eller et annet regnearkprogram. Behandlingen skjer i nettleseren. GPS-koordinater er slått av som standard. Selv uten dem kan tidsstempler og sensormålinger være personlige.

## Slik leser du CSV-filen

Hver FIT-registrering blir én rad i opprinnelig rekkefølge. Registreringsintervallene kan variere. Bruk UTC-tidsstemplene til å vise en treningsøkt over tid. Relative tidsstempler blir ikke kalenderdatoer. Hvis filen inneholder flere sammenkoblede FIT-filer, identifiserer filnummeret hver del.

Kolonner vises bare når data finnes. Tomme celler betyr at en måling mangler. En innendørs sykkeløkt kan for eksempel ha `power_w` og `heart_rate_bpm` uten GPS-spor. En effektmåling på 0 W forblir null. Hastighet er i meter per sekund, og distanse og høyde er i meter. Utvidet hastighet og høyde prioriteres over standardfeltene.

## Dette utelates fra eksporten

CSV-filen bruker faste engelske kolonnenavn og desimalpunktum. Den dekker vanlige record-felt og utelater rundesammendrag, hendelser og egendefinerte utviklerfelt. Frekvens er i registrerte sykluser per minutt og kan avvike fra skritt per minutt i en løpeapp. Åpne [FIT-viseren](../fit-viewer/) for å se ruten eller laste ned GPX. Bruk [GPX til CSV](../gpx-to-csv-converter/) for et GPX-spor.
