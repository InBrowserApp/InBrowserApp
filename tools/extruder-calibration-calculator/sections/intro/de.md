## Filamentvorschub messen

Prüfe nach dem Wechsel eines Antriebszahnrads oder Extruders, wie weit der Drucker Filament bei einer angeforderten Länge einzieht. Lies die aktuellen E-Steps pro mm in Marlin oder `rotation_distance` in der Klipper-Extruderkonfiguration ab. Übersetzung und Microstepping bleiben beim Test unverändert.

Befolge die Anleitung deines Druckers für langsamen Vorschub. Markiere das Filament weit genug vom Extrudereinlass entfernt, damit die Markierung sichtbar bleibt. Miss den Abstand vom Einlass zur Markierung vor und nach dem Vorschub. Ist der Vorschub bereits bekannt, wähle die tatsächliche Länge. Miss das eingehende Filament und nicht den Strang aus der Düse.

Fordere beispielsweise 100 mm an. Wandert die Markierung von 120 mm auf 24 mm, beträgt der tatsächliche Vorschub `120 − 24 = 96 mm`. Das sind 4 mm oder 4 % zu wenig.

## Warum Marlin und Klipper entgegengesetzt korrigieren

- **Marlin** speichert die Schritte pro Millimeter. Multipliziere den aktuellen Wert mit angefordertem geteilt durch tatsächlichen Vorschub. Im Beispiel ergibt `93 × 100 / 96 = 96.875` Schritte pro mm.
- **Klipper** verwendet den Vorschub pro Umdrehung. Multipliziere den aktuellen Wert mit tatsächlichem geteilt durch angeforderten Vorschub. Hier ergibt sich `22.68 × 96 / 100 = 21.7728`. Auf drei Dezimalstellen gerundet lautet der neue Wert `21.773`.

Der Rechner kopiert nur die Zahl mit Dezimalpunkt und verbindet sich nie mit dem Drucker. Befolge die Firmware-Dokumentation zum Anwenden und teste erneut. Siehe [Klipper-Anleitung zur Rotationsdistanz](https://www.klipper3d.org/Rotation_Distance.html).

## Wann die Messung wiederholt werden sollte

Schwanken die Messwerte, prüfe rutschende Zahnräder, Widerstand an der Spule oder eine Teilverstopfung vor der Kalibrierung. Gleichmäßiger Vorschub kann dennoch schlechte Drucke ergeben, wenn der Flussmultiplikator im Slicer falsch ist oder das Hotend nicht schnell genug schmilzt. Prüfe den [volumetrischen Durchfluss](/de/tools/3d-printing-flow-rate-calculator/) separat. Für den nächsten Druck [schätze das verbleibende Filament](/de/tools/remaining-filament-calculator/).
