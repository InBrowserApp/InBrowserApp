## Se OpenAPI-dokumentasjon fra en lokal fil

Åpne OpenAPI-filen i YAML- eller JSON-format, eller lim inn innholdet og velg **Vis dokumentasjon**. Viseren gjør OpenAPI 3.0- og 3.1-dokumenter til søkbar dokumentasjon. Du kan sjekke API-kontrakten mens du utvikler, gjennomgå en spesifikasjon du har fått tilsendt, eller finne ut hvilke felt et endepunkt godtar. Dokumentet blir værende i nettleseren din.

## Se hva et endepunkt tar imot og returnerer

Velg **Bruk eksempel**, og deretter `GET /books/{id}`. Under **Parametere** ser du at `id` er en påkrevd parameter i stien. Åpne `200`-svaret under **Svar**, og velg `Book` for å se det gjenbrukbare skjemaet. Velg `POST /books` for å se et eksempel på en skriveoperasjon. Under **Forespørselsinnhold** finner du innholdstypen, skjemaet og eventuelle eksempler fra spesifikasjonen.

## Åpne en spesifikasjon som er fordelt på flere filer

Viseren følger referanser i dokumentet, for eksempel `#/components/schemas/Book`. Hvis en referanse peker til en annen fil eller nettadresse, kan du samle filene i ett OpenAPI-dokument og åpne den samlede kopien. Du kan fortsatt se delene av spesifikasjonen som allerede er tilgjengelige.
