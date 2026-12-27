## Je Maidenhead-vak vinden

Voer eerst de breedtegraad en daarna de lengtegraad in decimale graden in. Bijvoorbeeld: `41.7148, -72.727` geeft `FN31pr` bij zes tekens. Scheid coördinaten met een puntkomma als je decimale komma’s gebruikt: `41,7148; -72,727`. Reken graden, minuten en seconden om met de [coördinatenomzetter](../dms-coordinate-converter/).

Radioamateurs gebruiken Maidenhead-locators, ook QTH-locators genoemd, om bij verbindingen en in wedstrijdlogs een globale locatie uit te wisselen. Een locator beschrijft een gebied. `fn31PR` geeft het midden daarvan, ongeveer `41.7291667, -72.7083333`. De oorspronkelijke stationscoördinaten zijn niet uit de code terug te halen.

## Hoe nauwkeurig is een locator?

Elk paar codeert eerst de lengtegraad en dan de breedtegraad. Meer paren verkleinen het gebied en maken de locatie nauwkeuriger. Kies de nauwkeurigheid die de andere operator of het wedstrijdreglement vraagt.

- `FN` is een veld van 20° lengte bij 10° breedte.
- `FN31` is een vak van 2° bij 1°.
- `FN31pr` is een deelvak van 5 bij 2,5 boogminuten.
- `FN31pr21` is een uitgebreid vak van 30 bij 15 boogseconden.

De breedte in kilometers neemt af richting de polen. Een punt op een binnengrens hoort bij de cel ten noorden of oosten ervan. Voor de buitengrenzen +90° en +180° gelden de laatste rij en kolom.

## Afstand en peiling tussen vakken

Voer een tweede locator in om de kortste afstand over het oppervlak van de WGS 84-ellipsoïde te schatten. De beginpeiling loopt met de klok mee vanaf het ware noorden, vanuit het midden van het eerste vak. Beide eindpunten zijn vakmiddens, ook als je coördinaten invoerde. Een andere locatorlengte kan de schatting dus veranderen.

Deze afstand houdt geen rekening met radiovoortplanting. Gebruik voor bekende stationsposities de [afstand tussen GPS-coördinaten](../latitude-longitude-distance-calculator/). Alle berekeningen gebeuren lokaal zonder je locatie op te vragen.
