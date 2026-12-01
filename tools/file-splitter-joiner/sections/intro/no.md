## Slik deler du en fil

Velg en fil under **Del fil** og angi maksimal delstørrelse. En fil på 250 MiB delt ved 100 MiB gir to deler på 100 MiB og én på 50 MiB. Last ned delene enkeltvis eller bruk **Last ned deler som ZIP** for å lagre dem sammen. Pakk ut ZIP-filen for å få separate deler til overføring.

## Slik setter du sammen nummererte fildeler

Åpne **Sett sammen deler** og velg alle delene av én fil. Verktøyet leser delnumrene fra filnavnene og sorterer delene numerisk. Det støtter navn som `backup.bin.part001-of-003` og enkle nummererte suffikser som `backup.bin.001`. Når settet er klart, velg **Last ned sammensatt fil** for å få tilbake `backup.bin`.

## Kontroller at alle delene er med

Behold hvert genererte filnavn med nummer og totalt antall. I et sett på tre viser `backup.bin.part001-of-003` og `backup.bin.part002-of-003` at del 3 mangler. Navn med enkle suffikser som `.001` angir rekkefølgen. Velg hele settet, inkludert den siste delen, når du setter sammen dette formatet. Deling og sammensetting behandler rå byte på enheten din.
