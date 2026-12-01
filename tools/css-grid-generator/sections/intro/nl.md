## Een CSS Grid-indeling maken

Begin met een pagina-indeling, een raster met kaarten of een leeg raster. Stel het aantal kolommen en rijen in en pas de tussenruimtes aan. Geef onder **Rij- en kolomafmetingen** elke rij of kolom een eigen hoogte of breedte. Met een zijbalk van `12rem` en een inhoudskolom van `1fr` krijgt de inhoud bijvoorbeeld de resterende ruimte.

## Elementen plaatsen met benoemde rastergebieden

Selecteer een lege cel en daarna de tegenoverliggende hoek van de rechthoek. Selecteer dezelfde cel twee keer voor een gebied van één cel. Selecteer een bestaand gebied om de naam te wijzigen of het gebied te verwijderen. De gegenereerde CSS gebruikt `grid-template-areas` op de container en `grid-area` op elk element. Elk benoemd gebied moet een rechthoek van vrije cellen vormen.

## CSS en HTML naar je project kopiëren

Kopieer de CSS naar je stylesheet en de HTML naar je pagina of component. De gegenereerde klassenamen koppelen de elementen aan hun gebieden. Vervang de voorbeeldtekst door je eigen inhoud. Gebruik eenheden zoals `fr`, `rem` en `%`, of stel een afmeting in zoals `minmax(8rem, 1fr)`, zodat de indeling kan meeschalen met de container.

## Wat zijn gridtracks en tussenruimtes?

Een gridtrack is de ruimte die één rij of kolom inneemt. Een track met `fr` krijgt een deel van de resterende ruimte. Met `auto` kan een track zich aanpassen aan de inhoud. Tussenruimtes houden aangrenzende tracks uit elkaar. Stel padding in op de container voor ruimte rondom het hele raster.
