## Spill av lokale lydfiler på nett

Velg én eller flere lydfiler, eller dra og slipp dem på siden. Trykk på avspillingsknappen for å lytte til den første filen, eller velg en annen fil i avspillingskøen. Bruk tidslinjen til å hoppe til et bestemt sted i opptaket. Når et spor er ferdig, går spilleren videre til neste spor.

Velg **Legg til filer** for å fylle på køen mens du lytter. Du kan fjerne enkeltfiler eller velge **Tøm køen** for å begynne på nytt.

## Hvilke lydformater kan jeg spille av?

Vanlige formater er MP3, WAV, FLAC, AAC, M4A, Ogg Vorbis og Opus. Spilleren kan også åpne AIFF, WMA, Monkey’s Audio (APE) og WavPack (WV). Bruk den til å sjekke et stemmeopptak, lytte til et tapsfritt album eller åpne en eldre lydfil.

Filendelsen angir filtypen eller containerformatet. Lyden i filen kan være kodet med ulike kodeker. En M4A-fil kan for eksempel inneholde AAC eller Apple Lossless (ALAC). Hvis filen ikke kan spilles av, kan du finne kodeken med verktøyet Medieinformasjonsviser.

## Hvorfor tar det lengre tid å starte avspillingen av enkelte filer?

Når nettleseren kan spille av en fil direkte, åpnes den i spilleren. For andre lydfiler som støttes, laster spilleren inn en WebAssembly-dekoder og lager en midlertidig MP3-kopi av det valgte sporet. Lange opptak kan ta litt lengre tid å klargjøre. Du kan velge et annet spor i mellomtiden.

## Blir filene mine lastet opp?

Nettleseren leser og spiller av filene på enheten din. Dekoderen lastes ned ved behov, og lyden behandles lokalt. Avspillingskøen beholdes så lenge siden er åpen.
