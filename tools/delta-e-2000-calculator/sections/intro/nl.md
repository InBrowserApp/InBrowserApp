## Referentiekleuren en gemeten Lab-waarden vergelijken

Met deze Delta E 2000-calculator controleer je meerdere kleurmetingen tegelijk, bijvoorbeeld van drukproeven, verpakkingsmonsters of productieruns. Open een CSV-bestand of plak rijen uit een spreadsheet. Elke rij koppelt één referentiekleur aan één gemeten monster. Gebruik voor beide sets CIELAB-waarden dezelfde meetomstandigheden, waaronder de lichtbron en de standaardwaarnemer.

Kies **Voorbeeld proberen** om de gegevensindeling te zien. De verplichte kolommen zijn `target_l`, `target_a`, `target_b`, `measured_l`, `measured_a` en `measured_b`. Zet desgewenst een naam of ID in `sample`. De volgorde van de kolommen maakt niet uit.

## Monsters aan je tolerantie toetsen

CIEDE2000 combineert verschillen in lichtheid, chroma en kleurtint tot één kleurverschil, aangeduid met ΔE00. Nul betekent dat de ingevoerde Lab-coördinaten overeenkomen. Gebruik de tolerantie die voor je opdracht is afgesproken. Het paar met de blauwe kleur in het voorbeeld heeft een ΔE00 van 2,0425. Bij een tolerantie van 2 moet je het monster controleren. Bij 2,1 valt het binnen de tolerantie. De vergelijking gebruikt de ongeronde uitkomst. Een waarde gelijk aan de tolerantie valt binnen de grens.

Kies **Toon te controleren rijen** om monsters buiten de tolerantie en rijen met ongeldige waarden te vinden. Voor een rij met ontbrekende of onleesbare Lab-coördinaten wordt geen kleurverschil berekend.

## Een rapport van de kleurverschillen downloaden

De CSV bevat alle monsters, beide sets Lab-waarden, de tolerantie, de ΔE00-uitkomst en de status. Een filter bepaalt welke rijen je op het scherm ziet. Het CSV-bestand bevat altijd de volledige reeks, zodat je het met een leverancier kunt delen of bij de meetgegevens kunt bewaren. De gegevens worden in je browser verwerkt.

[Implementatienotities en testgegevens van Sharma, Wu en Dalal](https://www.hajim.rochester.edu/ece/sites/gsharma/ciede2000/)
