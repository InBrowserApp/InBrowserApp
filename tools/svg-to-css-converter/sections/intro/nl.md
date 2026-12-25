## Een SVG als CSS-achtergrond gebruiken

Plak een `<svg>`-element, kies `background-image` en kopieer de declaratie naar een CSS-regel. De converter voegt de SVG-naamruimte toe als die ontbreekt op het hoofdelement. Het voorbeeld toont de bronafbeelding voordat je pagina afmetingen of maskering toepast.

Probeer het voorbeeldpictogram op een knop. Stel `background-repeat: no-repeat;`, `background-position: center;` en `background-size: 24px 24px;` in om één gecentreerd pictogram te tonen. Behoud de `viewBox` van de SVG zodat deze schaalt zoals bedoeld.

## Waarom bevat de data-URL %23?

Een data-URL sluit de afbeelding in het stylesheet in. Het gedeelte na `data:image/svg+xml,` is procentgecodeerde UTF-8. Een letterlijke `#` begint een URL-fragment, dus een kleur als `#2563eb` wordt `%232563eb`. Aanhalingstekens en regeleinden worden ook gecodeerd. Kies **Data-URL** als je alleen de URL nodig hebt, zonder CSS-eigenschap of `url()` eromheen.

## De pictogramkleur wijzigen met een masker

Een SVG die als achtergrond wordt geladen is een afzonderlijke afbeelding en neemt de omringende tekstkleur niet over. Kopieer voor een eenkleurig pictogram `mask-image` naar een element met een breedte en hoogte. Voeg `background-color: currentColor;`, `mask-size: contain;` en `mask-repeat: no-repeat;` toe. Ondoorzichtige delen tonen de kleur van het element en transparante delen verbergen die.

Kleine, zelfstandige pictogrammen werken het best. Externe lettertypen en gekoppelde afbeeldingen zijn in afbeeldingsmodus mogelijk niet beschikbaar. Codering verwijdert geen scripts en maakt het invoegen van niet-vertrouwde SVG in HTML niet veilig. Gebruik de [SVG-optimalisatie](/nl/tools/svg-optimizer/) om de bron te verkleinen of de [bestand-naar-data-URI-converter](/nl/tools/file-to-data-uri-converter/) voor een Base64-bestands-URL.
