## Slik sjekker du en Dockerfile

Lim inn innholdet i Dockerfile eller velg **Åpne fil**, og velg deretter **Sjekk Dockerfile**. Velg et funn for å gå til den aktuelle linjen og kolonnen. Med **Last inn eksempel** kan du prøve sjekken på en Dockerfile med en feil og en advarsel. Sjekken kjøres i nettleseren.

## Les feil og advarsler

Feil kan skyldes en manglende `FROM`-instruksjon, en ukjent instruksjon eller ugyldige argumenter. For eksempel trenger `COPY` både en kilde og et mål. Advarsler gjelder blant annet instruksjoner under utfasing, som `MAINTAINER`, eller gjentatte instruksjoner, som `CMD`. Behold riktig `CMD` i hver fase, og bruk `LABEL` til metadata om containerbildet. Hvis et valg gir en advarsel, kan du sjekke hvilken versjon av Dockerfile-syntaksen som støtter det. Resultatene viser den opprinnelige meldingen fra parseren sammen med den oversatte forklaringen.

## Sjekk en Dockerfile med flere byggefaser

Hver `FROM` starter en byggefase. Gi fasene unike navn når du bruker `AS`, slik at en referanse som `COPY --from=build` viser til riktig fase. Verktøyet sjekker instruksjonene og argumentene i teksten du legger inn. Docker kan også finne navngitte byggekontekster, grunnbilder og filer som instruksjonene viser til. [Dockerfile-referanse](https://docs.docker.com/reference/dockerfile/)

## Sjekk prosjektet med Docker

Kjør `docker build --check .` fra prosjektmappen. BuildKit bruker da byggekonteksten og versjonen av Dockerfile-syntaksen som prosjektet har valgt. Hvis filen har et annet navn, bruker du `docker build --check -f Dockerfile.dev .`. Dette kan avdekke problemer som avhenger av byggekonteksten, for eksempel en kildefil som `.dockerignore` utelater. [Byggesjekker i Docker](https://docs.docker.com/build/checks/)
