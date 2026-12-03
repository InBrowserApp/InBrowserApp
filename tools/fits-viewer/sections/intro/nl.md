## Een FITS-afbeelding openen

Kies **FITS-bestand openen** of sleep een `.fits`-, `.fit`- of `.fts`-bestand naar de viewer. FITS is een standaardformaat voor het opslaan van astronomische waarnemingen. Eén bestand kan meerdere header/data-eenheden (HDU's) bevatten, zoals een wetenschappelijke afbeelding, een onzekerheidsafbeelding of een tabel. Kies **Probeer een voorbeeld** om een waarneming van de Hubble-ruimtetelescoop te openen. Je eigen bestand blijft in je browser. [Hubble NICMOS-voorbeeld van NASA](https://fits.gsfc.nasa.gov/fits_samples.html)

## Het grijswaardebereik aanpassen

**Automatisch bereik** schat het zwart- en witpunt op basis van het 1e en 99e percentiel van de weergegeven pixels. Kies **Volledig bereik** voor een groter bereik. Voer zelf een **Zwartpunt** en **Witpunt** in om details binnen een kleiner bereik zichtbaar te maken. Deze waarden gebruiken de pixelschaal die door `BSCALE` en `BZERO` is gedefinieerd, als die aanwezig zijn. Bij **Lineair** leveren gelijke veranderingen in pixelwaarde gelijke helderheidsstappen op. **Asinh** geeft zwakkere structuren meer ruimte en comprimeert tegelijk de helderdere waarden.

## Een FITS-header of beeldkubus bekijken

Kies een **HDU** om te wisselen tussen de primaire gegevens en uitbreidingen. Open **FITS-header** om waarnemingsgegevens en metadata te vinden, zoals `OBJECT`, `EXPTIME`, `BUNIT` of WCS-trefwoorden. Gebruik **Beeldvlak** om door een driedimensionale kubus te bladeren. Afbeeldingsvoorvertoningen ondersteunen ongecomprimeerde twee- en driedimensionale FITS-beeldgegevens. Grote afbeeldingen worden bemonsterd zodat ze in de voorvertoning passen. HDU's met tabellen en tegelcompressie kunnen via hun headers worden bekeken. [FITS-formaatstandaard](https://fits.gsfc.nasa.gov/fits_standard.html)
