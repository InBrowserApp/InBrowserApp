## Aus einer Audioaufnahme ein Bild der Wellenform erstellen

Wähle eine Aufnahme aus oder probiere die drei Beispieltöne aus. Mit **Fläche** erhältst du einen detaillierten Umriss, mit **Balken** eine einfachere Grafik für kleine Formate. Lege die Bildgröße und die Farbe der Wellenform fest. Lass den Hintergrund transparent, um die Wellenform über ein Foto zu legen, oder schalte die Transparenz aus und wähle eine Hintergrundfarbe.

Nimm zum Beispiel mit dem [Audiorecorder](/tools/audio-recorder/) einen kurzen Gruß auf. Entferne mit dem [Audioschnittwerkzeug](/tools/audio-trimmer-merger/) längere Pausen am Anfang und Ende, damit der Gruß die ganze Bildbreite ausfüllt. Speichere für eine Präsentationsfolie ein breites PNG oder für eine gedruckte Karte eine skalierbare SVG-Datei.

## Was zeigt die Wellenform?

Die Zeit verläuft von links nach rechts. Für jeden Zeitabschnitt zählt der betragsmäßig größte Abtastwert aller Kanäle. Die höchste Spitze bestimmt den Maßstab für das gesamte Bild. Die Wellenform wird an der Mittellinie gespiegelt, sodass beide Hälften dieselben Spitzen zeigen. Eine leise Aufnahme kann im Bild genauso hoch ausschlagen wie eine laute.

Die drei Beispieltöne ergeben drei Gruppen von Spitzen, die allmählich abklingen. Auch ein kurzes Klicken kann eine hohe Spitze erzeugen. Welche Frequenzen vorkommen, siehst du im [Audio-Spektrogramm](/tools/audio-spectrogram/).

## PNG oder SVG?

Ein PNG hat feste Pixelmaße und lässt sich in den meisten Bildbearbeitungsprogrammen öffnen. Eine SVG-Grafik bleibt beim Vergrößern scharf. Das Schachbrettmuster kennzeichnet nur in der Vorschau die transparenten Bereiche. Keine der beiden Dateien enthält abspielbaren Ton.

Die Verarbeitung läuft im Browser. Verwende eine Mono- oder Stereoaufnahme mit höchstens 5 Minuten Länge und 64 MiB Dateigröße. Welche Formate unterstützt werden, hängt vom Browser ab. Lässt sich eine Aufnahme nicht öffnen, wandle sie mit dem [Audiokonverter](/tools/audio-converter/) in WAV um.
