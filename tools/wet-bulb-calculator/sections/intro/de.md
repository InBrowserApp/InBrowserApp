## Wie stark kann Verdunstung die Luft kühlen?

Die gewöhnliche Lufttemperatur ist die **Trockenkugeltemperatur**. Verdunstet Wasser in ungesättigter Luft, nimmt es Wärme auf. Die thermodynamische Feuchtkugeltemperatur schätzt, wo diese Kühlung endet, wenn die Luft ohne Wärmeaustausch mit der Umgebung gesättigt wird.

Bei **30 °C, 50 % relativer Luftfeuchte und 1013,25 hPa** beträgt die Feuchtkugeltemperatur etwa **22,0 °C (71,6 °F)**. Die Differenz von 8,0 °C heißt Feuchtkugeldifferenz und gibt eine ideale Grenze für die direkte Verdunstungskühlung an. Reale Geräte erreichen meist eine geringere Abkühlung. Bei 100 % relativer Luftfeuchte stimmen beide Temperaturen überein.

## Welchen Druck soll ich eingeben?

Verwenden Sie den Stationsdruck am Messort. Wetter-Apps zeigen oft den auf Meereshöhe reduzierten Druck; dieser kann in höheren Lagen zu hoch sein. Ein Millibar entspricht einem Hektopascal (hPa). Multiplizieren Sie Kilopascal mit 10, um hPa zu erhalten. Bei denselben 30 °C und 50 % Luftfeuchte sinkt die Schätzung bei 850 hPa auf etwa 21,6 °C.

## So funktioniert die Berechnung

Der Rechner verwendet psychrometrische Gleichungen von ASHRAE. Relative Luftfeuchte als Bruchteil mal Sättigungsdampfdruck ergibt den Dampfdruck `e`. Bei Gesamtdruck `P` in derselben Einheit beträgt der Feuchtegehalt `W = 0.621945 × e / (P − e)` in Kilogramm Wasserdampf pro Kilogramm trockener Luft. Angezeigt werden Gramm pro Kilogramm.

Für die Temperatur `T` in °C beträgt die Enthalpie feuchter Luft `1.006T + W(2501 + 1.86T)` in kJ pro Kilogramm trockener Luft. Das Verfahren verengt das Temperaturintervall, bis die Energiebilanz bei Sättigung zum eingegebenen Feuchtegehalt passt. Unter dem Gefrierpunkt verwendet es Eis für die feuchte Oberfläche. Wenn nahe dem Gefrierpunkt sowohl Eis als auch Wasser eine Lösung ergeben, verwendet der Rechner das Ergebnis für flüssiges Wasser. Ein flüssiger Docht kann nahe dem Gefrierpunkt einen anderen Wert liefern.

## Feuchtkugel, Taupunkt und Hitzebelastung

Der [Taupunkt](/de/tools/dew-point-calculator/) ist die Temperatur, bei der Luft durch Abkühlung ohne zusätzliche Feuchte gesättigt wird. Der [Hitzeindex](/de/tools/heat-index-calculator/) schätzt, wie heiß sich feuchte Luft im Schatten anfühlt. Für die Beurteilung der Hitzebelastung mittels WBGT sind weitere Messungen nötig, darunter die Wärmestrahlung. Diese Berechnung bestimmt keine sichere Expositionsdauer.
