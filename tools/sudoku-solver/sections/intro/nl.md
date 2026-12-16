## Een sudoku controleren zonder de oplossing te zien

Kies een vakje en voer een cijfer in via de cijfertoetsen op het scherm of je toetsenbord. Ga met de pijltjestoetsen naar een ander vakje. Wis een cijfer met Backspace of Delete. Kies **Puzzel controleren** om te zien of er precies één oplossing is. Je invoer blijft staan.

Wil je een hint? Kies een leeg vakje en druk op **Eén vakje onthullen**. Is het gekozen vakje al ingevuld, dan verschijnt het cijfer in het volgende lege vakje. Kies **Sudoku oplossen** voor de volledige oplossing. In beide gevallen kun je terug naar de oorspronkelijke puzzel.

## Een sudoku als tekst plakken

Gebruik één regel van 81 tekens of negen regels van elk negen tekens. Begin linksboven en lees elke rij van links naar rechts. Geef een leeg vakje aan met `0` of `.`. Spaties en regeleinden tellen niet mee. Zo stellen `53..7....` en `530070000` dezelfde eerste rij voor.

Als je het rooster laadt, vervangt het de huidige puzzel. Je kunt de volledige oplossing kopiëren als negen regels met cijfers.

## Wat betekent de uitkomst?

In een gewone sudoku komt elk cijfer van 1 tot en met 9 precies één keer voor in elke rij, elke kolom en elk blok van 3×3 vakjes. Een dubbel cijfer is direct in strijd met die regel. Ook zonder dubbele cijfers kan een sudoku onoplosbaar zijn. Vergelijk dan je invoer met het origineel.

Bij een unieke oplossing kan in elk leeg vakje maar één cijfer staan waarmee het hele rooster klopt. Zijn er meerdere oplossingen, dan blijft de invoer ongewijzigd. Controleer of je bij het overnemen een cijfer hebt overgeslagen.

De oplosser probeert verschillende cijfers en stopt zodra er een tweede oplossing is gevonden. Een zoeklimiet voorkomt dat de pagina bij lastige puzzels vastloopt. Als de limiet is bereikt, staat de uitkomst nog niet vast. De oplosser werkt in je browser en volgt alleen de standaardregels. Extra regels voor diagonalen of somgroepen bij Killer Sudoku tellen niet mee.
