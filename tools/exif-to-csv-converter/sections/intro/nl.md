## Fotometadata naar een spreadsheet exporteren

Selecteer meerdere originele foto’s of sleep ze samen hierheen. Controleer de tabel, kies of je gps-coördinaten wilt opnemen en download de CSV als UTF-8. Elk bestand krijgt een eigen rij in de selectievolgorde, ook bij gelijke bestandsnamen. Filter in Excel of een ander spreadsheet op cameramodel of sorteer op opnamedatum.

## Camera-instellingen in de CSV lezen

De opnamedatum komt uit de EXIF-tag `DateTimeOriginal`. Cameratijd `2025:04:12 16:30:00` wordt `2025-04-12 16:30:00` zonder tijdzoneconversie. De wijzigingsdatum van het bestand wordt nooit als vervanging gebruikt.

De belichtingstijd staat in seconden. Een sluitertijd van 1/250 s wordt `0.004`. Een foto op f/2.8 met een objectief van 50 mm heeft diafragmagetal `2.8` en brandpuntsafstand `50`. Merk, model, objectief, ISO en bestandsgrootte in bytes staan in aparte kolommen.

## Waarom zijn sommige cellen leeg?

Een leesbare afbeelding kan sommige of alle geselecteerde tags missen. Schermafbeeldingen en berichtenapps laten EXIF-gegevens vaak weg. Een onleesbaar bestand kan beschadigd zijn of een niet-ondersteund formaat hebben. Beide blijven in de CSV zodat je de lijst met de originelen kunt vergelijken. Gebruik de [EXIF-viewer](../exif-viewer/) voor een gedetailleerde blik op één bestand.

Coördinaten zijn standaard uitgesloten. Schakel ze alleen in als je de opgeslagen locaties wilt delen. De CSV gebruikt decimale graden en negatieve waarden voor zuid en west. Controleer ook bestandsnamen en opnametijden vóór het delen. Gebruik de [metadata-verwijderaar](../image-metadata-cleaner/) om metadata uit de foto’s zelf te verwijderen.
