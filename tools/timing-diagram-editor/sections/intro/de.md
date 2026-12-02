## Ein digitales Zeitdiagramm erstellen

Wählen Sie **Signal hinzufügen**, um eine Zeile anzulegen. Geben Sie dem Signal einen kurzen Namen und tragen Sie seinen Verlauf ein. Jedes Zeichen steht für ein gleich langes Zeitintervall. Erfassen Sie die Signale in separaten Zeilen, um ihre Wechsel auf derselben Zeitachse zu vergleichen.

Mit **Beispiel laden** sehen Sie ein Takt-, ein Daten- und ein Handshake-Signal gemeinsam. Ändern Sie einen Namen oder einen Signalverlauf und beobachten Sie die Vorschau. Mit **Rückgängig** stellen Sie die vorherige Signalliste wieder her, nachdem Sie eine Zeile entfernt oder das Beispiel geladen haben.

## Zustände im Signalverlauf lesen und bearbeiten

- `0` steht für den Logikpegel Low und `1` für den Logikpegel High.
- `x` steht für einen unbekannten Zustand. Im Diagramm erscheint er als schattierter Bereich.
- `z` kennzeichnet den hochohmigen Zustand. Im Diagramm erscheint er als gestrichelte Linie.
- `.` verlängert den vorherigen Zustand um ein Zeitintervall. Ein Punkt am Anfang steht für einen unbekannten Zustand. Leerzeichen können Abschnitte des Signalverlaufs zur besseren Lesbarkeit trennen.

Im Beispiel verwendet `DATA` die Folge `x.0.1...z.`. Das Signal beginnt mit zwei unbekannten Intervallen, bleibt zwei Intervalle auf Low und vier auf High und endet mit zwei hochohmigen Intervallen. Vergleichen Sie die Wechsel mit `CLK`. Dieses Signal wechselt in jedem Intervall zwischen Low und High. Ändern Sie ein Zeichen, um zu sehen, wie sich eine verschobene Flanke im Zeitdiagramm auswirkt.

## Ein Zeitdiagramm für die Dokumentation exportieren

Mit **SVG herunterladen** speichern Sie eine Vektorgrafik für ein Dokument, eine Folie oder Ihre Entwurfsnotizen. Mit **WaveJSON herunterladen** speichern Sie die Signalnamen und Zeichenfolgen der Zustände als JSON zur Verwendung in WaveDrom. Beide Exporte enthalten Signale mit gültigen, nicht leeren Verläufen und verwenden dieselben Zeitintervalle wie die Vorschau.
