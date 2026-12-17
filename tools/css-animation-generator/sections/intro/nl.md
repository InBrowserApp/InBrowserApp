## Een CSS-animatie met twee keyframes maken

Kies een voorinstelling en pas het begin en het einde afzonderlijk aan. Wil je een kaart van onderaf in beeld laten schuiven? Begin met een verticale verschuiving van 40 px en een dekking van 0%. Eindig met 0 px en een dekking van 100%. Positieve waarden verschuiven het element naar rechts of omlaag. Bij een schaal van 100% behoudt het element zijn oorspronkelijke grootte.

Stel de duur en de timingfunctie in en speel het voorbeeld af. Pauzeer om de beweging te bekijken of start de animatie opnieuw. Als je een waarde wijzigt, stopt het afspelen en zie je het geselecteerde keyframe. Met ‘Voorinstelling herstellen’ zet je de waarden terug naar die van de gekozen voorinstelling.

## De animatie op een element toepassen

Kopieer de CSS naar je stylesheet en geef een element de klasse `animated`, bijvoorbeeld `<div class="animated">Hello</div>`. De regel `@keyframes` definieert de twee toestanden. Met de verkorte eigenschap `animation` koppel je de animatie aan de klasse. Gebruik je meerdere gegenereerde animaties op één pagina? Geef elke klasse en elke keyframeregel een eigen naam en pas de verwijzing in de verkorte eigenschap aan.

Zolang de animatie van toepassing is, overschrijft ze de bestaande transformatie en dekking. Gebruikt het element al een transformatie voor de lay-out, plaats het dan in een omhullend element en animeer dat. Het voorbeeld gaat uit van een schrijfrichting van links naar rechts. Bij een schrijfrichting van rechts naar links kan de draairichting in CSS omkeren.

## Timing, herhaling en minder beweging

Gebruik `ease-out` om een element in beeld te laten komen of `linear` voor een gelijkmatige draaiing. Bij eenmalig afspelen blijft het laatste keyframe zichtbaar. Bij ‘Herhalen’ springt de animatie na elke cyclus terug naar het begin. Bij ‘Heen en weer’ keert de richting telkens om. De volledige heen- en terugweg duurt dus tweemaal zo lang als de ingestelde duur.

Het voorbeeld start alleen als je het afspeelt. De gekopieerde klasse start de animatie alleen automatisch als aan `prefers-reduced-motion: no-preference` is voldaan. Zorg dat het element ook zonder animatie bruikbaar is en dat bezoekers doorlopende bewegingen op je pagina kunnen pauzeren.

Verken het oorsprongspunt van transformaties met de [CSS transform-generator](/nl/tools/css-transform-generator/) of maak een eigen timingfunctie voor je stylesheet met de [CSS cubic Bézier-generator](/nl/tools/css-cubic-bezier-generator/).
