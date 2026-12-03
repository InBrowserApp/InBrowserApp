## Lag en graf med feilstolper fra måledata

Lim inn en tabell fra et regneark eller åpne en CSV- eller TSV-fil for å vise måleverdier med feilstolper. Bruk gjentatte målinger til å beregne gruppenes gjennomsnitt og variasjon, eller angi sentralverdier og feilavstander du allerede har beregnet. Hvert punkt viser den målte eller beregnede sentralverdien. Linjen med tverrstreker i endene viser feilintervallet.

## Formater dataene

### Gjentatte målinger

Velg **Gjentatte målinger** og bruk to kolonner. Den første inneholder et gruppenavn eller en numerisk X-verdi, og den andre inneholder én måleverdi. For å vise tre målinger for gruppe A angir du en overskrift som `Group,Measurement` og deretter `A,8`, `A,10` og `A,12` på separate rader. Disse målingene gir et gjennomsnitt på 10 og et utvalgsstandardavvik på 2.

### Verdier med beregnede feil

Velg **Verdier med feil** når du allerede kjenner sentralverdien og størrelsen på feilstolpene. En rad som `A,10,2` viser et punkt ved 10 med endepunkter ved 8 og 12. Med fire kolonner gir `A,10,1,3` endepunktene 9 og 13. Angi feilavstandene fra sentralverdien i samme enhet som måleverdien. Bruk **Første rad inneholder kolonnenavn** til å angi om første rad skal leses som data eller hoppes over.

## Velg hva feilstolpene skal representere

For gjentatte målinger beskriver **Utvalgsstandardavvik (SD)** hvor mye de enkelte måleverdiene varierer rundt gjennomsnittet. **Gjennomsnittets standardfeil (SEM)** anslår presisjonen til gjennomsnittet for uavhengige målinger. Verktøyet beregner SEM ved å dele utvalgsstandardavviket på kvadratroten av antall målinger. Har en gruppe bare én måling, vises punktet uten feilstolpe.

Når du angir feil direkte, bruker du **Etikett for feilstolper** til å beskrive hva avstandene betyr i analysen, for eksempel SD eller et 95 % konfidensintervall. Oppgi definisjonen av feil og utvalgsstørrelsen i rapporten slik at leserne kan tolke intervallene.

## Angi etiketter og skala og eksporter grafen

Bruk **Kategorier** for grupper som kontroller eller behandlinger. Velg **Numeriske verdier** for å plassere tidspunkter, doser eller andre tall med deres faktiske avstand på X-aksen. Angi akseetiketter og enheter før eksport. Angi for eksempel Time og min for X-aksen for å vise Time (min).

Velg **Last ned PNG** for å sette grafen inn i en rapport eller presentasjon, eller **Last ned SVG** for å beholde markører, akser og tekst redigerbare. Import, beregninger og eksport skjer i nettleseren.
