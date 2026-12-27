## Foto’s ordenen op opnamedatum

Selecteer JPEG-, HEIC-, PNG- of TIFF-foto’s van een of meer camera’s. Kies een datumnotatie, controleer de voorgestelde bestandsnamen en download de ZIP. Pak deze uit in een nieuwe map en sorteer op bestandsnaam om de foto’s in opnamevolgorde te zien. Je oorspronkelijke bestanden blijven staan.

Een foto met de naam `IMG_4081.JPG` die op 5 maart 2024 om 14:07:09 is genomen, wordt bijvoorbeeld `2024-03-05_14-07-09.JPG`. Als je de oorspronkelijke naam behoudt, krijg je `2024-03-05_14-07-09_IMG_4081.JPG`. Als meerdere foto’s dezelfde naam zouden krijgen, voegt de tool `_002`, `_003` enzovoort toe in de volgorde van selectie. Lange namen kunnen worden ingekort en onveilige tekens vervangen voor het uitpakken.

## Waarom sommige foto’s worden overgeslagen

De tool leest het EXIF-veld `DateTimeOriginal` zoals de camera het heeft vastgelegd, zonder tijdzones om te rekenen. Controleer of de cameraklokken gelijk staan voordat je verzamelingen samenvoegt. De wijzigingsdatum van een bestand kan veranderen bij kopiëren of bewerken en wordt daarom nooit als vervanging gebruikt.

Schermafbeeldingen, bewerkte afbeeldingen en foto’s uit berichtenapps missen vaak een volledige opnametijd. Controleer een bestand in de [EXIF-viewer](/nl/tools/exif-viewer/) of gebruik de [tool voor bestanden hernoemen in batches](/nl/tools/batch-file-renamer/) om bestanden zonder datum te nummeren.

De ZIP bevat de oorspronkelijke bestandsinhoud, inclusief locatiegegevens. Gebruik de [metadata-verwijderaar voor afbeeldingen](/nl/tools/image-metadata-cleaner/) op de hernoemde kopieën voordat je ze deelt als je die gegevens wilt verwijderen.
