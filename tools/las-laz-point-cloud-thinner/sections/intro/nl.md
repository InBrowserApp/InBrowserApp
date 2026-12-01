## Een LAS- of LAZ-puntenwolk openen

Open een `.las`- of `.laz`-bestand van een LiDAR-meting, dronevlucht of 3D-scan. LAZ is de gecomprimeerde vorm van LAS. Je ziet het oorspronkelijke aantal punten voordat je begint met uitdunnen. Probeer beide methoden op dezelfde puntenwolk met het terreinvoorbeeld.

## Kiezen hoe je het aantal punten vermindert

**Elk N-de punt behouden** selecteert punten in de volgorde waarin ze in het bestand staan. Bij 4 blijven het eerste punt en daarna elk vierde punt behouden. Zo kun je voorspelbaar minder punten overhouden voor analyse of visualisatie.

**Eén punt per voxel behouden** verdeelt de ruimte in een driedimensionaal raster. In elke kubus met punten blijft het punt behouden dat het eerst in het bestand staat. Grotere voxels verwijderen meer punten uit gebieden met een hoge puntdichtheid. Geef de grootte op in de coördinaateenheden van het bestand. Als de coördinaten in meters staan, levert een voxelgrootte van 1 een kubus met zijden van één meter op.

## De uitgedunde puntenwolk exporteren als LAS

Vergelijk het aantal behouden en verwijderde punten en download het resultaat als ongecomprimeerd `.las`-bestand. De export behoudt de oorspronkelijke coördinaten, classificatie, intensiteit, beschikbare kleur en extra attributen van de geselecteerde punten. Het coördinatenreferentiestelsel uit het bronbestand blijft behouden als het aanwezig is. De aantallen en ruimtelijke grenzen worden opnieuw berekend. Het LAS-bestand kan groter zijn dan een gecomprimeerd LAZ-bronbestand.

## Ondersteunde LAS- en LAZ-bestanden

De tool ondersteunt LAS 1.0 tot en met 1.4 met puntformaten 0–3 en 6–8. Voor bestanden met golfvormgegevens heb je software nodig die deze puntformaten ondersteunt. Gebruikt je bestand de compatibiliteitsmodus van LASzip, exporteer het dan eerst in het oorspronkelijke LAS-puntformaat. Het uitdunnen gebeurt op je apparaat. Grote puntenwolken vragen meer tijd. Je kunt het proces op elk moment annuleren en de selectie-instellingen wijzigen.
