## Eine NetCDF-Classic-Datei öffnen

Wählen Sie **NetCDF-Datei öffnen** oder legen Sie eine `.nc`-Datei im Viewer ab. CDF-1 und CDF-2 sind gängige Formate für Wetter-, Ozean- und andere gitterbasierte wissenschaftliche Daten. Mit **Beispiel ausprobieren** können Sie einen kleinen Satz von Ozeanbeobachtungen erkunden. Der Viewer liest den Dateikopf und kurze Wertevorschauen lokal in Ihrem Browser.

## Variablen, Dimensionen und Attribute prüfen

Wählen Sie unter **Variablen** eine Variable aus, um ihren Datentyp, die Reihenfolge der Dimensionen, ihre Form und ihre Attribute zu sehen. Einheiten und Beschreibungen werden häufig als Attribute gespeichert. Unter **Dimensionen** sehen Sie die Länge jeder Dimension und erkennen eine unbegrenzte Dimension, etwa eine Zeitachse, die mit neuen Beobachtungen wachsen kann. Unter **Globale Attribute** finden Sie Angaben zur gesamten Datei, etwa Titel, Quelle und Konventionen.

## Gespeicherte Werte interpretieren

**Gespeicherte Werte** zeigt eine Stichprobe vom Anfang einer Variablen in Dateireihenfolge. Die Werte erscheinen so, wie sie gespeichert sind. Bei einer gepackten Variable können ihre Attribute beschreiben, wie die gespeicherten Zahlen mithilfe von `scale_factor`, `add_offset` und `_FillValue` zu interpretieren sind. Dieser Viewer liest die CDF-1- und CDF-2-Kodierungen von NetCDF Classic. NetCDF-4 und CDF-5 verwenden andere Kodierungen.
