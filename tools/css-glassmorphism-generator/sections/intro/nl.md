## Een matglazen paneel maken met CSS

Kies een lichte of donkere tint en pas de vervaging en dekking aan boven de voorbeeldafbeelding of een foto van je apparaat. Probeer voor een kaart boven een gedetailleerde foto 16 px vervaging en 60% tintdekking. Een hogere dekking verbergt meer van de achtergrond. Bij 100% is het paneel effen en heeft vervaging geen zichtbaar effect.

Kopieer de CSS naar je stylesheet en voeg `class="glass-panel"` toe aan een kaart of navigatiebalk. Stel de binnenruimte en indeling in je eigen stijlen in. Plaats een foto of [CSS-kleurverloop](/nl/tools/css-gradient-generator/) achter het paneel. De voorbeeldafbeelding blijft in je browser en maakt geen deel uit van de gekopieerde CSS.

## Waarom is de tekst scherp maar de achtergrond wazig?

De eigenschap `backdrop-filter` verandert de pixels achter het paneel. Door een doorschijnende achtergrond blijven die zichtbaar, terwijl de tekst en pictogrammen van het paneel scherp blijven. Met `opacity` op het hele element zou ook de inhoud vervagen. Gebruik de [CSS-filtergenerator](/nl/tools/css-filter-generator/) om de afbeelding zelf te vervagen.

Een effen kleur bevat geen details om te vervagen. Ontbreekt het effect, controleer dan of het paneel de achtergrond overlapt en of een bovenliggend element met eigen dekking of filter het achtergrondgebied niet beperkt. Vervaging is een visueel effect en verbergt gevoelige inhoud niet veilig.

## Het alternatief en tekstcontrast controleren

De regel begint met een effen achtergrond. Browsers die achtergrondfilters ondersteunen passen het glaseffect toe, tenzij een ondersteunde voorkeur voor minder transparantie om een effen paneel vraagt. Schakel de effen voorvertoning in om beide versies te vergelijken zonder de code te wijzigen.

Controleer de leesbaarheid boven de lichtste en donkerste delen, vooral als het paneel tijdens het scrollen beweegt. Streef voor normale tekst naar een contrastverhouding van minimaal 4,5 op 1. Meet de weergegeven achtergrond achter de tekst en controleer die met de [kleurcontrastchecker](/nl/tools/color-contrast-checker/).
