## Kontrollera en Dockerfile

Klistra in din Dockerfile eller välj **Öppna fil**. Välj sedan **Kontrollera Dockerfile**. Välj ett problem för att gå till dess rad och kolumn. Välj **Läs in exempel** för att prova en Dockerfile som innehåller ett fel och en varning. Kontrollen körs i webbläsaren.

## Läs fel och varningar

Fel visar brister som en saknad `FROM`-instruktion, en okänd instruktion eller ogiltiga argument. Till exempel behöver `COPY` en källa och ett mål. Varningar kan gälla instruktioner som fasas ut, som `MAINTAINER`, eller upprepade instruktioner som `CMD`. Behåll rätt `CMD` för varje byggsteg och använd `LABEL` för avbildningens metadata. Om en varning gäller ett alternativ kan du kontrollera vilken version av Dockerfile-syntaxen som stöder det. Resultaten visar parserns ursprungliga meddelande tillsammans med den översatta förklaringen.

## Kontrollera en Dockerfile med flera byggsteg

Varje `FROM` startar ett byggsteg. Ge stegen unika namn när du använder `AS`, så att en referens som `COPY --from=build` pekar på rätt steg. Verktyget granskar instruktionerna och deras argument i den angivna texten. Docker kan även slå upp namngivna byggkontexter, basavbildningar och filer som instruktionerna hänvisar till. [Referens för Dockerfile](https://docs.docker.com/reference/dockerfile/)

## Kontrollera projektet med Docker

Kör `docker build --check .` från projektkatalogen för att köra BuildKits kontroller med projektets byggkontext och version av Dockerfile-syntaxen. Använd `docker build --check -f Dockerfile.dev .` om filen har ett annat namn. Det kan hitta problem som beror på byggkontexten, till exempel en källfil som utesluts av `.dockerignore`. [Byggkontroller i Docker](https://docs.docker.com/build/checks/)
