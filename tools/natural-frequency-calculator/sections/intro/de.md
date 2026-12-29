## Was bestimmt die Eigenfrequenz einer Feder?

Lenkt man eine Masse leicht aus ihrer Gleichgewichtslage aus und lässt sie los, zieht die Feder sie zurück. Ihre Trägheit trägt sie über die Gleichgewichtslage hinaus. Die Eigenfrequenz **f** zählt die vollständigen Schwingungen pro Sekunde in Hertz. Die Periodendauer **T** ist die Zeit für eine vollständige Schwingung, etwa vom höchsten zum tiefsten Punkt und zurück.

Für die Masse **m** in Kilogramm und die Federkonstante **k** in N/m gilt für die Kreisfrequenz `ω = √(k/m)` in rad/s. Daraus folgen `f = ω/(2π)` und `T = 1/f`. Eine viermal so steife Feder verdoppelt bei gleicher Masse die Frequenz. Eine Vervierfachung der Masse verdoppelt dagegen die Periodendauer.

## Beispiel mit 2 kg Masse

Eine Feder mit 200 N/m (0,2 N/mm) ergibt `ω = √(200/2) = 10 rad/s`. Das entspricht etwa **1,59155 Hz** oder **0,628319 s pro Schwingung**. Zur Kontrolle messen Sie mit einer [Stoppuhr](../stopwatch/) zehn vollständige Schwingungen vom ersten bis zum elften Maximum und teilen die Zeit durch zehn.

Um eine Feder für eine Zielfrequenz auszuwählen, wählen Sie die Federkonstante und geben Masse und Frequenz ein. Für 2 kg bei 2 Hz ergibt `k = m(2πf)²` etwa **316 N/m**. Ist stattdessen die Periodendauer bekannt, verwenden Sie `ω = 2π/T`. Für eine unbekannte Masse gilt `m = k/ω²`.

## Wann gilt dieses Modell?

Es gilt für eine bewegte Masse und eine lineare Feder mit vernachlässigbarer Masse und Dämpfung. Die Schwerkraft verschiebt bei einer vertikalen Feder die Gleichgewichtslage, ändert aber diese ideale Frequenz nicht. Eine schwere Feder, Reibung oder mehrere bewegte Teile können die gemessene Bewegung verändern. Aus dieser Schätzung allein lässt sich keine sichere Belastung ableiten.

Sind Kraft und Dehnung bekannt, bestimmen Sie die Federkonstante mit dem [Rechner für das Hookesche Gesetz](../hookes-law-calculator/). Für ein an einem Faden schwingendes Gewicht verwenden Sie den [Fadenpendel-Rechner](../simple-pendulum-calculator/).
