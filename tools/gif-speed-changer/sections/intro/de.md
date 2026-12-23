## Ein GIF beschleunigen oder verlangsamen

Öffne ein animiertes GIF oder probiere den hüpfenden Ball. Wähle eine Geschwindigkeit oder bewege den Regler. Wähle **Abspielen** für die Vorschau. Eine Änderung stoppt die Vorschau, damit du beim ersten Frame beginnen kannst. Bei 1× prüfst du das Original. Lade das neue GIF herunter, wenn die Zeitsteuerung passt.

Mit 0,5× haben Betrachtende mehr Zeit, eine Bildschirmaufnahme zu lesen. Eine Animation von drei Sekunden dauert etwa sechs Sekunden. Bei 2× dauert sie etwa 1,5 Sekunden. Die angezeigten Zeiten gelten für einen Durchlauf, unabhängig von Wiederholungen.

## Warum kann die Dauer vom Ziel abweichen?

GIF speichert Verzögerungen in Schritten von 10 ms. Das Tool teilt jede Frame-Verzögerung durch die Geschwindigkeit, wendet die Grenzen an und rundet die laufende Summe auf die nächsten 10 ms. Dadurch verteilt sich die Rundung auf die Frames. Bei 2× werden zwei aufeinanderfolgende Frames von je 50 ms am Anfang zu 30 ms und 20 ms; die Gesamtdauer von 50 ms bleibt erhalten.

Viele Browser spielen Frames mit fehlender Verzögerung oder weniger als 20 ms etwa 100 ms lang ab. Das Tool verwendet dafür diese Schätzung. Angepasste Verzögerungen liegen zwischen 20 ms und 655,35 Sekunden. Ein GIF mit bereits 20 ms pro Frame kann hier nicht schneller laufen. Die tatsächliche Wiedergabe kann je nach Programm abweichen.

## Was bleibt in der Datei?

Das Tool ändert die Zeitsteuerung ohne erneute Bildkodierung. Frame-Reihenfolge, Abmessungen, Farben, Transparenz, Schleifeneinstellungen und eingebettete Metadaten bleiben erhalten. Die Dateigröße ändert sich meist wenig. Zum Verkleinern nutze den [GIF-Kompressor](/de/tools/gif-compressor/) oder [ändere die GIF-Größe](/de/tools/gif-resizer/).

Die Verarbeitung erfolgt in diesem Browser. Wähle ein animiertes GIF mit höchstens 25 MB und 500 Frames. Jede Seite darf bis zu 4096 Pixel haben. Breite mal Höhe mal Frameanzahl darf 100 Millionen Pixel nicht überschreiten.
