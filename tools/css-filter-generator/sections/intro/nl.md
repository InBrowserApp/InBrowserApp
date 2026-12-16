## CSS-filters op een afbeelding toepassen

Pas de schuifregelaars op het voorbeeld aan of kies een stilstaande PNG-, JPEG- of WebP-afbeelding van je apparaat. De afbeelding blijft in je browser. Schakel naar het origineel om het effect te vergelijken en kopieer de declaratie naar een CSS-regel voor je afbeelding. Het oorspronkelijke bestand blijft ongewijzigd.

Probeer `filter: contrast(110%) saturate(125%);` voor een levendigere productminiatuur. Om een monochrome afbeelding te tonen totdat iemand eroverheen beweegt, gebruik je `filter: grayscale(100%);` voor de afbeelding en `filter: none;` bij hover. Houd belangrijke informatie op aanraakschermen zichtbaar zonder hover.

## Waarom de filtervolgorde belangrijk is

De browser past functies van links naar rechts toe. Zo geeft `grayscale(100%) sepia(100%)` een warme bruine tint. De omgekeerde volgorde eindigt met een afbeelding in grijswaarden. De generator gebruikt de volgorde van de regelaars en laat neutrale instellingen weg. Resetten geeft `filter: none;`.

Helderheid, contrast en verzadiging blijven bij 100% ongewijzigd. Hogere waarden versterken het effect. Tintrotatie verschuift kleuren met een hoek, terwijl vervaging CSS-pixels gebruikt. Vervaagde randen kunnen buiten de afbeelding uitsteken. Het voorbeeld snijdt ze af bij het kader.

## Wat beïnvloedt een CSS-filter?

Een filter op een container beïnvloedt ook de tekst en kinderen ervan. Richt je op de afbeelding zelf om bijschriften scherp te houden. Gebruik `backdrop-filter` op een doorschijnend paneel om het gebied erachter te vervagen. CSS-effecten zijn omkeerbaar, dus gebruik vervaging nooit om privégegevens te verbergen.

Gebruik [helderheid en contrast aanpassen](/nl/tools/image-brightness-contrast/) om aangepaste pixels als PNG op te slaan. Probeer de [CSS clip-pathgenerator](/nl/tools/css-clip-path-generator/) om de zichtbare omtrek te wijzigen.
