## Slik finner du dupliserte filer i en mappe

Velg **Velg mappe** for å søke gjennom en mappe og undermappene. Prøv med en nedlastingsmappe, eksporterte bilder eller en gammel sikkerhetskopi. Rapporten grupperer filer med identisk innhold og viser stien til hver kopi. Bruk **Kopier stier** for å lagre listen for hver gruppe mens du gjennomgår filene i filbehandleren. Søket kjøres i nettleseren, og filene blir på enheten din.

## Hvordan oppdages dupliserte filer?

Filer med samme størrelse er kandidater. Verktøyet leser hver kandidat i blokker og sammenligner SHA-256-kontrollsummen med de andre kandidatene av samme størrelse. For eksempel vises `Downloads/photos/beach.jpg` og `Downloads/backup/beach-copy.jpg` i samme gruppe hvis de inneholder de samme bytene. Et bilde med endret størrelse, et redigert dokument eller en fil med bare samme navn kan ha forskjellig innhold.

## Hva betyr størrelsen på ekstra kopier?

Verktøyet teller filene du kunne fjernet hvis du beholdt én kopi fra hver gruppe. En gruppe med tre kopier av en fil på 4 MiB har to ekstra kopier på til sammen 8 MiB. Gruppene med størst ekstra kopier vises først. Velg hvilken sti du vil beholde ut fra hvor du bruker filen. Flytting og sletting gjøres i filbehandleren.
