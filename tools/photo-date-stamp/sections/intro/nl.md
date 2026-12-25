## Een datum op foto’s zetten

Kies een of meer stilstaande JPEG-, PNG- of WebP-foto’s. Het voorbeeld gebruikt waar beschikbaar de oorspronkelijke opnamedatum van elke foto. Kies een hoek, tekstgrootte en kleur en bepaal of de tijd erbij moet. Wissel tussen foto’s om te controleren dat gezichten en belangrijke details zichtbaar blijven.

Download de geselecteerde foto of de hele batch als ZIP. Duurt een reis bijvoorbeeld drie dagen, behoud dan de cameradatum van elke foto en gebruik dezelfde stijl. Voer voor scans van één gebeurtenis één datum in en pas die op alle foto’s toe.

## Waar komt de datum vandaan?

De tool leest het EXIF-veld `DateTimeOriginal`. Een camerawaarde `2024:06:15 18:30:12` kan verschijnen als **2024-06-15 18:30**. De tijd blijft die van de cameraklok, ook als je browser in een andere tijdzone staat. Corrigeer datum of tijd vóór export als de cameraklok verkeerd stond.

Berichtenapps en screenshots laten de opnamedatum vaak weg. De wijzigingsdatum kan gewoon de kopieerdag zijn, dus ontbrekende datums blijven leeg. Gebruik de [EXIF-viewer](/nl/tools/exif-viewer/) om de oorspronkelijke metadata te bekijken.

## Wat verandert in de gedownloade kopie?

De stempel wordt onderdeel van de pixels. Het origineel blijft ongewijzigd. De kopie behoudt de weergegeven afmetingen en oriëntatie. JPEG-foto’s worden opnieuw als JPEG gecodeerd, wat de kwaliteit iets kan verminderen. PNG- en WebP-invoer levert PNG-kopieën met behoud van transparantie. Oorspronkelijke metadata wordt niet gekopieerd. Gebruik voor een naam, copyrightmelding of logo de [watermerktool](/nl/tools/image-watermark/).
