## Kontroller monteringsfilene før du bestiller kretskort

Åpne kretskortets stykkliste (BOM) og den tilhørende komponentplasseringslisten (CPL), også kalt pick-and-place-fil eller centroidfil. Verktøyet sammenligner komponentbetegnelser som `R1`, `C12` og `U3`. Det viser hvilke betegnelser som bare finnes i én fil, markerer duplikater i hver fil og sjekker at plasseringsradene inneholder numeriske X- og Y-koordinater.

Bruk eksporterte filer fra samme kortrevisjon og for de samme komponentene som skal monteres. Filene leses lokalt i nettleseren.

## Les sammenligningen

- **Mangler i CPL** betyr at en komponent i stykklisten mangler en plasseringsrad. Sjekk om loddemønsteret ble utelatt da posisjonene ble eksportert, eller om komponentbetegnelsen er endret.
- **Mangler i BOM** betyr at en plassering mangler en tilsvarende oppføring i stykklisten. Sjekk om begge filene kommer fra samme designrevisjon og monteringsvariant.
- **Duplisert komponentbetegnelse** betyr at en betegnelse forekommer mer enn én gang i samme fil. Bruk de oppgitte radene for å finne gjentakelsen. Den kan også forekomme på én enkelt stykklisterad med flere komponenter.
- **X/Y mangler eller er ugyldig** betyr at en plasseringsrad har en tom eller uleselig koordinat. Null og negative koordinater er gyldige når de er angitt i forhold til kortets plasseringsnullpunkt.

Et testpunkt, et referansemerke eller en komponent merket DNP (skal ikke monteres) kan med hensikt stå i bare én av filene. Bruk rapporten til å avgjøre hvilke forskjeller du må rette opp. Kontroller rotasjon, kortside og delenumre i kretskortprogrammet eller hos monteringstjenesten.

## Klargjør eksportene av stykklisten og plasseringslisten

Velg CSV-, TSV- eller XLSX-filer. For CPL kan du også bruke en posisjonsfil i tekstformat fra KiCad. Vanlige kolonneoverskrifter for komponentbetegnelser er `Designator`, `Reference` og `Ref`. Plasseringskoordinater kan stå under for eksempel `Mid X` / `Mid Y` eller `PosX` / `PosY`. I en XLSX-fil bruker verktøyet det første regnearket med de nødvendige kolonnene.

En celle i stykklisten med `R1, R2, R3` teller som tre komponentbetegnelser. Bruk én betegnelse per rad i plasseringstabellen. Prøv eksempelfilene for å se hvordan grupperte komponenter i stykklisten, en duplisert plassering og en manglende koordinat vises i rapporten.

[JLCPCBs krav til pick-and-place-filer](https://jlcpcb.com/help/article/pick-place-file-for-pcb-assembly) · [KiCads dokumentasjon for eksport fra kretskortredigereren](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html)
