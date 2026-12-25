## Ein Foto in schwarze und weiße Punkte umwandeln

Wähle ein PNG-, JPEG- oder WebP-Einzelbild oder probiere das Beispiel. Beginne bei **100 %**, um Abstufungen in Gesichtern und am Himmel zu erhalten. Verringere die Stärke für klarere Umrisse in einem Logo. Bei **0 %** legt ein einzelner Helligkeitsschwellenwert fest, ob ein Pixel schwarz oder weiß wird.

Vergleiche das Ergebnis mit dem Original und wechsle zur tatsächlichen Größe, um das Punktmuster zu prüfen. Die angepasste Vorschau kann grau erscheinen, weil der Browser benachbarte Punkte zusammen skaliert. Lade das PNG herunter, um die ursprünglichen Pixelmaße zu behalten.

## So funktioniert Floyd–Steinberg-Dithering

Jedes Pixel wird über Weiß zusammengesetzt und in einen Helligkeitswert umgerechnet. Der nächstliegende Wert Schwarz oder Weiß ersetzt ihn. Bei voller Stärke wird die Differenz an vier noch nicht bearbeitete Nachbarpixel weitergegeben. Das Pixel rechts erhält 7/16, die drei darunter erhalten von links nach rechts 3/16, 5/16 und 1/16.

Eine mittelgraue Fläche wird beispielsweise zu einer Mischung aus schwarzen und weißen Punkten. Aus der Entfernung wirkt das Muster wie ein mittlerer Ton, obwohl das Ergebnis nur zwei Farben enthält.

## Bilder für E-Paper oder Thermodruck vorbereiten

[Ändere zuerst die Bildgröße](/tools/image-resizer/) auf die Geräteauflösung. Bereite für ein Display mit 800 × 480 Pixeln ein Bild mit 800 × 480 Pixeln vor, bevor du es rasterst. Eine spätere Größenänderung kann das Muster verwischen und wieder Graustufen erzeugen.

Das PNG enthält deckende schwarze und weiße Pixel. Die Dateikodierung kann mehr als ein Bit pro Pixel verwenden. Falls deine Software ein 1-Bit-BMP benötigt, öffne das heruntergeladene PNG im [BMP-Konverter](/tools/image-to-bmp-converter/) und wähle die 1-Bit-Option.
