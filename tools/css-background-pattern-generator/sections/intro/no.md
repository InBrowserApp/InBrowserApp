## Slik lager du en gjentakende CSS-bakgrunn

Velg et mønster og juster avstanden. Endre diameteren for prikker og linjebredden for rutenett eller striper. Bruk fargefeltene eller lim inn heksadesimale farger. Kopier CSS-koden og legg deklarasjonen i en regel som `.card { … }`.

Velg for eksempel Rutenett, sett avstanden til 24 px og linjebredden til 1 px. Resultatet ligner rutepapir med en linje hver 24. CSS-piksel i begge retninger. Dobler du avstanden til 48 px, er linjene like tynne.

## Hvordan gjentas mønstrene?

En radial gradient lager en prikk. Forskjøvede prikker bruker to forskjøvede lag. To vinkelrette lineære gradienter danner et rutenett. Striper gjentas langs gradientaksen, så vinkelen endrer også retningen på stripene. Et sjakkbrett bruker en konisk gradient med fire kvadranter. Et kvadrat på 16 px trenger en flis på 32 × 32 px for å gjenta begge fargene.

Nettleseren tegner mønstrene uten å laste ned et bilde. Kortformen `background` erstatter tidligere bakgrunnsinnstillinger på samme element. Prøv [CSS-gradientgeneratoren](../css-gradient-generator/) for en jevn fargeovergang.

## Kan jeg legge mønsteret over et bilde?

Velg en gjennomsiktig bakgrunn for å la mellomrommene være gjennomsiktige. Forhåndsvisningen viser mønsteret på lyse og mørke flater. Bare mønsteret tas med i CSS-koden. For å beholde et eksisterende bilde kan du legge mønsteret på et eget element over det.

Bruk [fargevelgeren](../color-picker/) for å finne en merkevarefarge. For tekst på et mønster bør du [sjekke kontrasten](../color-contrast-checker/) mot begge fargene. Et ensfarget felt bak teksten kan hjelpe hvis en farge ligger for nær tekstfargen.
