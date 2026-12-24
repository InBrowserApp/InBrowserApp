## Ein animiertes GIF umkehren

Wähle ein animiertes GIF oder lege es ab. Die umgekehrte Datei wird im Browser vorbereitet. Wähle **Abspielen**, um die Bewegung zu prüfen, und **GIF herunterladen** zum Speichern. Die Vorschau startet pausiert. Ändere den Wiedergabemodus, um eine neue Version aus dem Original zu erstellen.

Das Umkehren ändert die Frame-Reihenfolge. Die Bildausrichtung bleibt erhalten, sodass Text lesbar bleibt. Ein Spritzer scheint beispielsweise zurück in ein Glas zu fließen.

## Rückwärts oder als Boomerang-Schleife?

- **Rückwärts** macht aus `A B C D` die Folge `D C B A` und behält die ursprüngliche Wiederholungszahl. Ein einmal abgespieltes GIF läuft weiterhin einmal.
- **Vorwärts und zurück** erzeugt `A B C D C B` und läuft endlos. Das Auslassen doppelter Endpunkte vermeidet zusätzliche Pausen. Bei nur zwei Frames wechseln diese einfach ab.

Jeder Frame behält seine gespeicherte Verzögerung. Manche Programme verlangsamen sehr kurze Verzögerungen. Passe das Tempo mit [GIF-Geschwindigkeit ändern](/de/tools/gif-speed-changer/) an.

## Bildqualität und Dateigrenzen

Das Tool setzt jeden vollständigen Frame vor der Umordnung zusammen, einschließlich aus früheren Frames übernommener Bereiche. Die Abmessungen bleiben gleich. Erneutes Kodieren kann Farben verändern oder die Datei vergrößern, besonders wenn das Original nur Änderungen zwischen Frames speichert.

Der Browser hält die Frames im Speicher. Verwende ein animiertes GIF bis 25 MB, 500 Frames, 4.096 Pixel pro Seite und insgesamt 20 Millionen Pixel. Beispielsweise ergeben 400 × 250 Pixel × 100 Frames 10 Millionen Pixel. Für größere Animationen nutze [GIF-Größe ändern](/de/tools/gif-resizer/), für MP4 [Video rückwärts abspielen](/de/tools/video-reverser/).
