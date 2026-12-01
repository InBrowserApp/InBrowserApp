## Een vloeiend schalende waarde in CSS maken

Voer twee viewportbreedtes en de gewenste grootte bij elke breedte in. Stel een kop bijvoorbeeld in op `16px` bij een viewport van `320px` en op `32px` bij `1280px`. Kopieer de gegenereerde `clamp()`-expressie naar een CSS-eigenschap die een lengtemaat accepteert, zoals `font-size`, `padding` of `gap`.

## Hoe de clamp()-expressie werkt

CSS gebruikt een minimum, een voorkeurswaarde en een maximum. De voorkeurswaarde combineert een vast deel met een deel in `vw` om tussen de twee opgegeven groottes te interpoleren. Buiten dat breedtebereik blijft de grootte op de dichtstbijzijnde grenswaarde. Wil je dat de grootte afneemt als de viewport breder wordt? Stel dan een kleinere eindgrootte in. De numeriek kleinste grootte komt nog steeds als eerste argument in de CSS-expressie.

## Kiezen tussen px en rem

Gebruik `px` als je beide grenzen in pixels wilt uitdrukken. Kies `rem` voor grenzen die afhangen van de lettergrootte van het hoofdelement en vul de lettergrootte in die je ontwerp gebruikt. Bij een basis van `16px` komt `24px` overeen met `1.5rem`. Als de lettergrootte van het hoofdelement verandert, kunnen de uiteindelijke waarden en de breedtegrenzen van een expressie met rem ook veranderen.

## Het resultaat bij verschillende breedtes controleren

Versleep de schuifregelaar of voer een breedte in om de berekende grootte in pixels te controleren. Vergelijk het resultaat op beide grenspunten en bij een breedte ertussen. De voorvertoning gebruikt de door jou opgegeven lettergrootte voor het hoofdelement. Test bij tekst de expressie op je pagina met verschillende breedtes en zoomniveaus.
