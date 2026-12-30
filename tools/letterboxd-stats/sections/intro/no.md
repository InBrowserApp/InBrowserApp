## Slik ser du Letterboxd-statistikken din

Eksporter dataene fra [datainnstillingene på Letterboxd](https://letterboxd.com/settings/data/). Pakk ut ZIP-filen og velg `diary.csv` i hovedmappen. Filen blir i nettleseren. Prøv diagrammene uten konto ved å laste inn eksemplet.

Velg et år for å vise alle tolv måneder, også de uten filmvisninger. Kopier sammendraget til filmdagboken din. Det inneholder tall og karakterer uten filmtitler eller emneknagger.

## Hva teller som en visning?

Hver oppføring teller én gang. To filmer på lørdag og et gjensyn med én av dem på søndag gir tre visninger på to dager. Bare `Yes` i `Rewatch` teller som gjensyn.

Diagrammene bruker `Watched Date` i formatet `YYYY-MM-DD`. Hvis et regneark har endret datoene til for eksempel `03/04/21`, velger du om måned eller dag står først. Tosifrede årstall tolkes som 2000–2099. Åpne den originale CSV-filen fra ZIP-arkivet hvis du er usikker. En film sett 31. desember og registrert 2. januar teller i desember. `Date` er registreringsdatoen og `Year` er filmens utgivelsesår. En oppføring uten gyldig visningsdato teller med i totalen, men gir ingen ekstra filmdag.

## Slik beregnes snittkarakteren

Bare karakterer fra en halv til fem stjerner i trinn på en halv stjerne teller. Med 4 stjerner, 3½ stjerner og en visning uten karakter blir snittet av de to karakterene 3,75. Fordelingen viser hvor ofte du ga hver karakter.

`watched.csv` og `ratings.csv` inneholder ikke samme historikk. Bruk [Netflix-seerstatistikk](../netflix-viewing-stats/) for data fra Netflix.
