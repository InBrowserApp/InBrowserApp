## Untertitel für einen Videoausschnitt zuschneiden

Wenn du einen kurzen Ausschnitt aus einer längeren Aufnahme schneidest, verwendet die ursprüngliche Untertiteldatei weiterhin die Zeitachse der gesamten Aufnahme. Wähle die SRT- oder WebVTT-Datei und gib dieselben Anfangs- und Endzeiten wie im Videoeditor ein. Verwende für das Ende die Position auf der ursprünglichen Zeitachse, nicht die Länge des Ausschnitts. Lass das Ende leer, um alles ab dem Anfang zu behalten.

Prüfe die neuen Zeitangaben und lade die Datei herunter. Bei Playern, die Untertitel anhand des Namens finden, lege Video und Untertitel mit übereinstimmenden Namen im selben Ordner ab, zum Beispiel `demo.mp4` und `demo.srt`.

## Was geschieht an den Schnittpunkten?

Bei einem Ausschnitt von **01:30 bis 02:00** erscheint ein Untertitel von 01:32–01:35 bei 00:02–00:05. Die zwei Sekunden ohne Untertitel am Anfang bleiben erhalten. Zeiten können auch in Sekunden und mit bis zu drei Dezimalstellen eingegeben werden: 90.5 und 01:30.500 bezeichnen denselben Zeitpunkt.

Ein Untertitel von 01:29 bis 01:31 bleibt von 00:00 bis 00:01 erhalten. Untertitel, die genau bei 01:30 enden oder genau bei 02:00 beginnen, werden ausgeschlossen. Der vollständige Text eines Untertitels, der einen Schnitt überlappt, bleibt erhalten. Prüfe diese Wörter anhand des Tons.

## Dateiformate und Zeitangaben

Der Download verwendet UTF-8 und das ursprüngliche Untertitelformat. SRT-Einträge werden ab 1 neu nummeriert. Eigenständige WebVTT-Dateien behalten Cue-Kennungen und Positionierung. Streaming-Segmente mit X-TIMESTAMP-MAP benötigen zunächst eine eigenständige Zeitachse.

Mit dem [Video-Trimmer](/de/tools/video-trimmer/) kannst du das Video selbst schneiden. Wenn Untertitel während der Wiedergabe zunehmend asynchron werden, korrigiere die Abweichung mit [Untertitel-Timing synchronisieren](/de/tools/subtitle-drift-fixer/).
