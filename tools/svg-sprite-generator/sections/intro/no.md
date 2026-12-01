## Samle SVG-ikoner i én sprite

Velg to eller flere SVG-filer, eller prøv eksemplet. Generatoren plasserer hvert ikon i et `<symbol>`-element og lager en unik symbol-ID basert på filnavnet. Ikonets viewBox og sideforhold beholdes. Generatoren skriver om interne referanser slik at hvert ikon beholder sine egne fargeoverganger, masker og klippebaner. Se gjennom forhåndsvisningene og fjern ikoner du ikke vil ha med.

## Last ned spriten og gjenbruk ikoner i HTML

Last ned `sprite.svg` og legg filen på samme nettsted som HTML-siden. Velg Kopier HTML ved et ikon for å få et `<svg>`-element med en `<use>`-referanse som `sprite.svg#home`. Tilpass filbanen, bredden og høyden til siden din. Den kopierte koden behandler ikonet som dekorativt. Hvis ikonet formidler informasjon på egen hånd, gi det ytre SVG-elementet en tekstetikett og fjern `aria-hidden`.

## Klargjør SVG-filer for et gjenbrukbart ikonsett

Bruk frittstående SVG-ikoner med `viewBox` eller angitte mål. Statiske CSS-regler kan flyttes til stilattributter på elementene de gjelder. Hvis utseendet avhenger av mediespørringer eller brukerhandlinger, gjør om reglene til statiske SVG-attributter eller stiler på elementene før du legger til ikonet. Generatoren utelater skript, metadata fra redigeringsverktøy og innebygd HTML. Filene behandles i nettleseren din.
