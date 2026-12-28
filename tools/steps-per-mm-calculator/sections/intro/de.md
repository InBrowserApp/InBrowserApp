## Wie viele Schrittimpulse bewegen eine Achse um 1 mm?

Verwende die Vollschrittzahl des Motors, die Mikroschritteinstellung des Treibers und den Verfahrweg des Schlittens pro Motorumdrehung. Teile die Impulse pro Umdrehung durch diesen Weg, um die **Schritte pro Millimeter** zu erhalten.

Ein 1,8°-Motor benötigt `360 / 1.8 = 200` Vollschritte pro Umdrehung. Bei 1/16 Mikroschritten sendet die Steuerung `200 × 16 = 3200` Impulse pro Umdrehung. Verwende die für den Schritteingang des Treibers eingestellte Unterteilung. Eine interne Interpolation auf höhere Auflösung ändert diese Impulszahl nicht.

## Zahnriemen und Gewindespindeln

Bei einer Riemenachse multiplizierst du den Abstand der Riemenzähne mit der Zähnezahl der **Antriebsscheibe**. Bei 2 mm Teilung und 20 Zähnen bewegt eine Umdrehung den Riemen um 40 mm. Die Einstellung beträgt `3200 / 40 = 80` Schritte/mm. Ein Impuls entspricht einem nominellen Weg von 0,0125 mm oder 12,5 µm.

Bei einer Spindelachse gib den **Vorschub pro Umdrehung** direkt ein, falls er angegeben ist. Andernfalls multipliziere die Gewindesteigung mit der Anzahl der Gänge. Die Gewindesteigung ist der axiale Abstand benachbarter Gewindegänge. Zähle die unabhängigen Gewindeanfänge am Spindelende. 2 mm Gewindesteigung und vier Gänge ergeben `2 × 4 = 8 mm` pro Umdrehung und `3200 / 8 = 400` Schritte/mm. Würden 2 mm als Vorschub eingegeben, wäre die Einstellung viermal zu hoch.

## Welcher Wert gehört in die Steuerung?

Marlin und GRBL verwenden für Linearachsen Schritte pro Millimeter. Klipper verwendet `rotation_distance` in Millimetern und konfiguriert Motor-Schrittzahl und Mikroschritte separat. In den Beispielen beträgt dieser Weg 40 für den Riemen und 8 für die Spindel. Eine Änderung der Mikroschritteinstellung ändert die Impulszahl, aber nicht den mechanischen Weg pro Umdrehung.

Die Berechnungen setzen eine direkt gekoppelte Riemenscheibe oder Spindel und denselben Weg für Schlitten und Riemen beziehungsweise Mutter voraus. Bei Getriebeuntersetzungen und beweglichen Rollensystemen sind die tatsächlichen Übersetzungsverhältnisse nötig. Spiel, Verformung und Motorbelastung können die Positioniergenauigkeit begrenzen. Prüfe die Einrichtung mit einer kurzen, langsamen Bewegung, für die die Achse genug Platz hat. Für den gemessenen Filamentvorschub verwende den [Extruder-Kalibrierungsrechner](/de/tools/extruder-calibration-calculator/).
