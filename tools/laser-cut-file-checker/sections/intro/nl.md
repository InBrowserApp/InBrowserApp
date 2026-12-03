## Controleer een lasersnijtekening voordat je die opstuurt

Open een SVG of ASCII-DXF om de vectorcontouren te bekijken die je wilt laten snijden. De weergave markeert open eindpunten en dubbele lijnsegmenten, toont de breedte en hoogte van de tekening en schat de totale snijlengte. Probeer de voorbeeldbeugel om de markeringen te zien voordat je je eigen tekening controleert.

## Lees de markeringen en de snijlengte

- **Open eindpunten** markeren uiteinden die niet op een ander segment aansluiten. Controleer of de beoogde snijcontouren gesloten zijn, ook bij gaten en sleuven. Een graveerlijn kan bewust open blijven.
- **Dubbele segmenten** markeren lijnsegmenten met dezelfde eindpunten, ook als ze in tegengestelde richting lopen. De snijsoftware kan die rand meerdere keren volgen. Controleer gedeeltelijk overlappende lijnen zo nodig in je editor.
- **Geschatte snijlengte** telt de getekende vectorsegmenten op, inclusief dubbele segmenten en open paden. Bochten worden bij benadering gemeten. De machinebewegingen, aanlooppaden en de compensatie voor de snijbreedte hangen af van je snijinstellingen.

Tekst, rasterafbeeldingen, gevulde vlakken en andere niet-ondersteunde objecten kunnen worden overgeslagen. Zet tekst om naar contouren als die moet worden uitgesneden. Exporteer de snijcontouren los van graveer- of constructielagen als je alleen over de sneden een rapport wilt.

## Controleer de tekenschaal en plaatmaten

De breedte en hoogte omvatten de hele geometrie. Door een kader of achtergebleven lijn kunnen de maten groter uitvallen dan die van het onderdeel. Gebruik **Vergelijken met plaatformaat** als je de beschikbare afmetingen in de oriëntatie van de tekening kent.

De controle leest de tekeneenheid van het DXF-bestand als die is opgegeven. Staat er geen eenheid in het bestand, kies dan de eenheid die je in je CAD-editor hebt gebruikt. Lengtematen in SVG volgen de standaard SVG-eenheden, met 96 pixels per inch. Vergelijk de lengte van een bekende rand met de getoonde maten voordat je het bestand opstuurt.

[Richtlijnen van SendCutSend voor het voorbereiden van bestanden](https://sendcutsend.com/guidelines/)
