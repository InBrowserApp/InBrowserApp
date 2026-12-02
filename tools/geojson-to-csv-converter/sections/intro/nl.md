## Een GeoJSON-attributentabel naar CSV exporteren

Open een `.geojson`- of `.json`-bestand, of plak een GeoJSON Feature of FeatureCollection. Bekijk het tabelvoorbeeld en download een CSV in UTF-8 met één rij per object. De converter gebruikt de sleutels in `properties` als kolommen. Geometrie en object-ID’s op het hoogste niveau verschijnen alleen in de tabel als dezelfde gegevens ook in `properties` zijn opgenomen.

## Kolommen en waarden van alle objecten behouden

De converter voegt ook een kolom toe als het attribuut maar bij een deel van de objecten voorkomt. Ontbrekende waarden en null-waarden worden lege cellen. Arrays en objecten worden als JSON-tekst in één cel opgeslagen. Tekst met komma’s, aanhalingstekens of regeleinden komt tussen aanhalingstekens te staan, zodat je de CSV als tabel kunt openen. Lange numerieke ID’s behouden al hun cijfers in de CSV.

## Het CSV-bestand in een spreadsheet of GIS openen

Gebruik de CSV in Excel, LibreOffice, QGIS of een script voor gegevensverwerking. Importeer kolommen met ID’s als tekst als je in een spreadsheet alle cijfers wilt behouden. Het tabelvoorbeeld toont de eerste rijen voor een snelle controle. Het bestand wordt in je browser gemaakt en bevat alle rijen.

Als een eigenschapsnaam of tekstwaarde op een spreadsheetformule lijkt, zet de CSV-export er standaard een apostrof voor. Schakel **Formules als tekst behandelen** uit om de oorspronkelijke tekst te exporteren.
