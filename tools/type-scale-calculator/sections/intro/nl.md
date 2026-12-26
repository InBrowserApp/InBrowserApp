## Een typografische schaal voor je website

Neem de lettergrootte van je lopende tekst als basis. Probeer factor 1,125 voor een subtiel verschil tussen labels en alinea’s of 1,25 voor meer contrast tussen koppen. Kies hoeveel stappen je boven en onder de basis wilt. Voer een echte kop in en vergelijk alle groottes met de lettertypen die je browser kan gebruiken.

## Hoe werkt de schaalfactor?

Bij elke stap omhoog vermenigvuldig je de grootte met de factor. Bij elke stap omlaag deel je erdoor. De formule is `size = base × ratio^step`. Met een basis van 16 px en factor 1,25 krijg je eerst 20 px en daarna 25 px. Een stap onder de basis is 12,8 px. Test of kleine tekst bij de beoogde zoomstand nog goed leesbaar is.

## CSS-variabelen gebruiken

De lettergrootte van het hoofdelement html kan afwijken van de basisgrootte van de lopende tekst. Staat html op 16 px, dan is 20 px gelijk aan `1.25rem`. Bij 20 px op html wordt diezelfde 20 px gelijk aan `1rem`. Vergelijk losse waarden met de [Converter voor PX, REM en EM](../px-rem-em-converter/).

Plak het blok `:root` in je stylesheet. Gebruik `font-size: var(--step-0);` voor lopende tekst en `font-size: var(--step-2);` voor een kop als die stap bestaat. Negatieve stappen hebben namen zoals `--step--1`. De variabelen veranderen de lettergrootte van html niet. Met de [Calculator voor CSS clamp()](../css-clamp-calculator/) kun je tussen twee groottes interpoleren om een kop mee te laten groeien met de breedte van het venster.
