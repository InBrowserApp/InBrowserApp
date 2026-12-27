## Een laadindicator voor een webpagina maken

Kies een draaiende ring, pulserende stippen of bewegende balken. Stel de breedte in pixels en de duur van één cyclus in milliseconden in. Een kortere duur versnelt de animatie. Probeer **24 px en 900 ms** voor een compacte indicator naast ‘Wijzigingen opslaan…’.

Gebruik de donkere achtergrond om de kleur op een ander oppervlak te bekijken. De achtergrond van het voorbeeld en de pauzeknop blijven in de generator. Alleen de kleur van de indicator komt in de CSS. De tekst erft de kleur van je pagina, dus [controleer het contrast](/nl/tools/color-contrast-checker/) met de werkelijke achtergrond.

## Waar plaats je de HTML en CSS

Plak de CSS in je stylesheet en plaats de HTML waar de status moet verschijnen. De animatie gebruikt CSS-keyframes en heeft geen JavaScript-bibliotheek of afbeeldingsbestand nodig. Je app bepaalt wanneer de status verschijnt en wanneer deze wordt verwijderd of vervangen door een resultaat.

De ring draait eenmaal per cyclus. De stippen en balken gebruiken drie elementen met verspringende vertragingen. Geef voor verschillende ontwerpen op één pagina elke set klassen en keyframes een eigen naam en werk de verwijzingen bij. Gebruik de [CSS-animatiegenerator](/nl/tools/css-animation-generator/) voor een eigen overgang tussen twee standen.

## Houd het laadbericht ook zonder beweging bruikbaar

De gegenereerde HTML gebruikt `role="status"` voor een live-regio met een niet-dringende aankondiging en `aria-hidden="true"` voor de decoratieve vorm. Plaats voor betrouwbare aankondigingen eerst een lege statusregio op de pagina en werk de inhoud bij zodra de taak begint. Herhaal het bericht niet bij elke animatiecyclus.

De animatie draait alleen als `prefers-reduced-motion: no-preference` overeenkomt. Bij minder beweging blijft de vorm stilstaan en het bericht zichtbaar. Gebruik een laadindicator als onbekend is hoeveel werk resteert. Als het voltooide percentage bekend is, kan een `<progress>`-element met label nuttiger zijn.
