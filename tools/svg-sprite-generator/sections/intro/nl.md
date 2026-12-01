## Bundel SVG-iconen in één sprite

Kies twee of meer SVG-bestanden of probeer het voorbeeld. De generator zet elk icoon in een `<symbol>`-element en gebruikt de bestandsnaam als basis voor een unieke symbool-ID. De viewBox en beeldverhouding blijven behouden. De generator past interne verwijzingen aan, zodat kleurverlopen, maskers en uitsnijdpaden bij het juiste icoon blijven. Bekijk de voorvertoningen en verwijder iconen die je wilt weglaten.

## Download de sprite en gebruik de iconen in HTML

Download `sprite.svg` en plaats het bestand op dezelfde site als je HTML-pagina. Met ‘Kopieer HTML’ naast een icoon krijg je een `<svg>`-element met een verwijzing via `<use>`, bijvoorbeeld `sprite.svg#home`. Pas het bestandspad, de breedte en de hoogte aan je pagina aan. Het gekopieerde codefragment behandelt het icoon als decoratief. Als het icoon zelf informatie overbrengt, geef het buitenste SVG-element dan een tekstlabel en verwijder `aria-hidden`.

## Bereid SVG-bestanden voor op een herbruikbare iconenset

Gebruik zelfstandige SVG-iconen met een `viewBox` of vaste afmetingen. Statische CSS-regels kun je overzetten naar inline stijlen op de elementen waarvoor ze gelden. Hangt de stijl af van mediaqueries of interactie, zet die dan om in statische SVG-attributen of inline stijlen voordat je het icoon toevoegt. Scripts, metagegevens van editors en ingesloten HTML worden weggelaten. Je browser verwerkt de bestanden lokaal.
