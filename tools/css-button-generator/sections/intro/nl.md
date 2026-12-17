## Ontwerp een knop voor je pagina

Kies een beginstijl en pas de knoptekst en kleuren aan. De kleurkiezer en hexvelden met zes tekens regelen dezelfde kleuren. Pas de binnenruimte aan om ruimte binnen de rand toe te voegen. Met bijvoorbeeld 12 px verticale en 24 px horizontale binnenruimte krijgt de tekst aan weerszijden twee keer zoveel ruimte als boven en onder.

Beweeg de aanwijzer over het voorbeeld of schakel op een touchscreen naar de hoverstatus. Druk op Tab om de knop focus te geven en de focusrand te zien. Aan het voorbeeld is geen actie gekoppeld.

## Controleer beide achtergrondkleuren

De twee verhoudingen vergelijken de tekst met de standaardachtergrond en de achtergrond bij hover. Elk resultaat gebruikt de WCAG AA-grens voor normale tekst van minstens 4,5 op 1, ook als je de tekst groter maakt. Wit op #2563eb voldoet, maar wit op #93c5fd niet.

Deze controles gelden alleen voor het label. Controleer ook de knoprand en focusrand tegen de achtergrond van je eigen pagina. Gebruik de [kleurcontrastchecker](/nl/tools/color-contrast-checker/) om andere kleurenparen te vergelijken.

## De HTML en CSS gebruiken

Plak de HTML waar je de knop wilt plaatsen en voeg de CSS toe aan je stylesheet. Gebruik in beide dezelfde klassenaam. De knop erft de lettertypefamilie van de pagina, waardoor regelafbrekingen kunnen veranderen.

De HTML gebruikt `type="button"` om te voorkomen dat een formulier wordt verzonden. Koppel de knop aan je eigen actie of gebruik `type="submit"` om een formulier te verzenden. Gebruik voor navigatie een link met een `href` en dezelfde klasse. Behoud de regel `:focus-visible`, zodat toetsenbordgebruikers kunnen zien waar ze zijn.
