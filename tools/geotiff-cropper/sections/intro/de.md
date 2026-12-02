## Ein GeoTIFF anhand geografischer Grenzen zuschneiden

Öffne ein GeoTIFF (`.tif` oder `.tiff`) und ziehe in der Rastervorschau ein Rechteck auf. Wenn du den gewünschten Bereich kennst, kannst du stattdessen seine westlichen, südlichen, östlichen und nördlichen Grenzkoordinaten eingeben. Prüfe die Ausdehnung und Pixelmaße der Ausgabe und lade das zugeschnittene GeoTIFF herunter. Mit dem Beispiel kannst du den Zuschnitt an einem kleinen Höhenraster ausprobieren.

## Koordinaten im Referenzsystem des Rasters eingeben

Verwende das Koordinatenreferenzsystem, das oberhalb der Grenzfelder angegeben ist. In einem geografischen System wie EPSG:4326 steht X für den Längengrad und Y für den Breitengrad, jeweils in Grad. Bei einem Raster in UTM gibt X den Ostwert und Y den Nordwert in Metern an. Das Werkzeug beschränkt den Ausschnitt auf die Rasterfläche und übernimmt alle Pixel, die sich ganz oder teilweise mit dem Rechteck überschneiden. Die angezeigte Ausdehnung der Ausgabe gibt die tatsächlichen Außengrenzen dieser Pixel an.

## Die ursprünglichen Rasterdaten erhalten

Der Ausschnitt behält das Koordinatenreferenzsystem, die Pixelauflösung, die Bänder und den NoData-Wert der Quelldatei bei. Er wird verlustfrei komprimiert und lässt sich in QGIS oder einem anderen GIS öffnen. Das Werkzeug verarbeitet nach Norden ausgerichtete GeoTIFFs mit eingebettetem Koordinatenreferenzsystem direkt im Browser.
