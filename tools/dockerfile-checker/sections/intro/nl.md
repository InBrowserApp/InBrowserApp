## Een Dockerfile controleren

Plak de inhoud van je Dockerfile of kies **Bestand openen**. Kies daarna **Dockerfile controleren**. Selecteer een melding om naar de bijbehorende regel en kolom te springen. Met **Voorbeeld laden** kun je de controle uitproberen op een Dockerfile met een fout en een waarschuwing. De controle vindt plaats in je browser.

## Fouten en waarschuwingen lezen

Fouten wijzen bijvoorbeeld op een ontbrekende `FROM`-instructie, een onbekende instructie of ongeldige argumenten. Zo heeft `COPY` een bron en een bestemming nodig. Waarschuwingen wijzen op verouderde instructies zoals `MAINTAINER` of herhaalde instructies zoals `CMD`. Behoud de juiste `CMD` per fase en gebruik `LABEL` voor metadata van de image. Controleer bij een waarschuwing over een optie welke versie van de Dockerfile-syntaxis die optie ondersteunt. De resultaten tonen de oorspronkelijke parsermelding naast de vertaalde uitleg.

## Een Dockerfile met meerdere buildfasen controleren

Elke `FROM` start een buildfase. Geef elke fase een unieke naam als je `AS` gebruikt, zodat een verwijzing zoals `COPY --from=build` bij de bedoelde fase uitkomt. De tool controleert de instructies en hun argumenten in de opgegeven tekst. Docker kan ook de benoemde buildcontexten, basisimages en bestanden vinden waarnaar de instructies verwijzen. [Dockerfile-naslag](https://docs.docker.com/reference/dockerfile/)

## Het project met Docker controleren

Voer `docker build --check .` uit in je projectmap. Zo voert BuildKit controles uit met de buildcontext en Dockerfile-syntaxisversie van je project. Gebruik bij een andere bestandsnaam `docker build --check -f Dockerfile.dev .`. Dit kan problemen aan het licht brengen die van de buildcontext afhangen, zoals een bronbestand dat door `.dockerignore` wordt uitgesloten. [Buildcontroles van Docker](https://docs.docker.com/build/checks/)
