## Zwei Binärdateien vergleichen

Wähle die beiden Dateien aus und klicke auf **Dateien vergleichen**. Das funktioniert mit Archiven, Firmware-Abbildern, exportierten Daten und anderen Dateien. Das Werkzeug liest entsprechende Bytepositionen blockweise und zählt alle Unterschiede. Beide Dateien werden im Browser gelesen und bleiben auf deinem Gerät.

## Offsets und hexadezimale Bytes lesen

Der Offset beginnt am Anfang jeder Datei bei null. Beispielsweise ist `0x00000010` der Offset 16 und damit das siebzehnte Byte. Steht an derselben Position in der ersten Datei `7F` und in der zweiten `80`, zählt das als eine abweichende Byteposition. Die Tabelle zeigt bis zu die ersten 64 Unterschiede in Reihenfolge; die Gesamtzahl umfasst alle abweichenden Positionen.

## Dateien unterschiedlicher Länge vergleichen

Ist eine Datei kürzer, zeigt die Tabelle an nicht erreichten Positionen **Dateiende**. Ist eine Datei mit 100 Bytes mit den ersten 100 Bytes einer Datei mit 104 Bytes identisch, liegt der erste Unterschied bei Offset 100 und es gibt insgesamt vier Unterschiede. Der Vergleich nutzt gleiche Offsets. Ein eingefügtes Byte kann daher den Rest einer Datei verschieben und viele spätere Unterschiede erzeugen.
