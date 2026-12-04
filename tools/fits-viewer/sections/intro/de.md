## Ein FITS-Bild öffnen

Wählen Sie **FITS-Datei öffnen** oder ziehen Sie eine `.fits`-, `.fit`- oder `.fts`-Datei auf den Betrachter. FITS ist ein Standardformat zur Speicherung astronomischer Beobachtungen. Eine Datei kann mehrere Header-Daten-Einheiten (HDUs) enthalten, etwa ein wissenschaftliches Bild, ein Unsicherheitsbild oder eine Tabelle. Mit **Beispiel ausprobieren** öffnen Sie eine Beobachtung des Hubble-Weltraumteleskops. Ihre eigene Datei bleibt in Ihrem Browser. [Hubble-NICMOS-Beispiel der NASA](https://fits.gsfc.nasa.gov/fits_samples.html)

## Den Graustufenbereich anpassen

**Automatischer Bereich** schätzt Schwarz- und Weißpunkt anhand des 1. und 99. Perzentils der angezeigten Pixel. Für einen größeren Bereich wählen Sie **Vollständiger Bereich**. Geben Sie **Schwarzpunkt** und **Weißpunkt** selbst ein, um Details in einem engeren Bereich hervorzuheben. Die Werte verwenden die durch `BSCALE` und `BZERO` definierte Pixelskalierung, sofern vorhanden. Bei **Linear** entsprechen gleichen Änderungen des Pixelwerts gleiche Helligkeitsschritte. **Asinh** gibt schwächeren Strukturen mehr Raum und komprimiert hellere Werte.

## Einen FITS-Header oder Datenwürfel untersuchen

Wählen Sie eine **HDU**, um zwischen den Primärdaten und Erweiterungen zu wechseln. Öffnen Sie **FITS-Header**, um Beobachtungsdetails und Metadaten wie `OBJECT`, `EXPTIME`, `BUNIT` oder WCS-Schlüsselwörter zu finden. Mit **Bildebene** wechseln Sie durch einen dreidimensionalen Datenwürfel. Die Bildvorschau unterstützt unkomprimierte zwei- und dreidimensionale FITS-Bilddaten. Große Bilder werden für die Vorschau abgetastet. Tabellen und kachelkomprimierte HDUs lassen sich über ihre Header untersuchen. [FITS-Formatstandard](https://fits.gsfc.nasa.gov/fits_standard.html)
