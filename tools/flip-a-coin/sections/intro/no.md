## Slå mynt og kron på nett

Avtal hva mynt og kron betyr før dere kaster. Hvis det blir kron, kan for eksempel laget ditt begynne. Blir det mynt, begynner det andre laget. Trykk på mynten eller velg **Kast mynten**. Med tastatur kan du gå til knappen og trykke på mellomromstasten eller Enter.

Solen står for kron og månen for mynt. Den store mynten viser det siste resultatet. Velg **Kast 10 ganger** eller **Kast 100 ganger** for å legge en hel serie til de tidligere kastene. Historikken viser opptil ti kast med det nyeste først.

## Er det like stor sjanse for mynt og kron?

For hvert kast henter nettleseren en ny tilfeldig byte via Web Crypto API. Halvparten av de 256 mulige verdiene gir kron og resten gir mynt. Animasjonen påvirker ikke resultatet.

Hvert kast har 50 % sannsynlighet for kron og 50 % for mynt, selv etter flere like resultater på rad. Før første kast er sannsynligheten for å få kron fem ganger på rad `1/32`. Har du allerede fått kron fem ganger på rad, er sannsynligheten for kron i neste kast fortsatt `1/2`.

## Sammenlign prosentandelene

Får du kron i 6 av 10 kast, er den observerte andelen kron 60 %. Når antall kast øker, vil andelene gjerne nærme seg 50 %, men det er ingen garanti for en helt jevn fordeling.

Velg **Nullstill** for å starte et nytt forsøk. Resultatene blir på denne siden og slettes når du laster den inn på nytt.
