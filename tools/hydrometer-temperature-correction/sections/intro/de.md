## So korrigieren Sie die Spindelablesung

Lesen Sie die Skala für die relative Dichte (SG) Ihrer Bierspindel ab und messen Sie die Temperatur derselben Probe. Prüfen Sie die **Kalibriertemperatur** auf der Spindel oder in der Anleitung. Übliche Angaben sind 20 °C (68 °F) und 60 °F (etwa 15,56 °C). Verwenden Sie die Angabe Ihres Instruments, unabhängig von der Raumtemperatur.

Geben Sie den gemessenen SG-Wert als `1,050` oder `1050` ein. Bei einer Probe mit **30 °C** und einer auf **20 °C** kalibrierten Spindel beträgt der korrigierte SG-Wert etwa **1,0526**. Die Änderung beträgt +0,0026. Sind beide Temperaturen gleich, bleibt der Messwert unverändert.

## Warum verändert die Temperatur den Messwert?

Warme Würze dehnt sich normalerweise aus und wird weniger dicht, sodass die Spindel tiefer einsinkt. Der Rechner schätzt den Wert bei Kalibriertemperatur mit einer üblichen Braukorrektur. Er rechnet die Temperaturen in Fahrenheit um und multipliziert den gemessenen SG-Wert mit dem Verhältnis zweier Temperaturfaktoren.

`SG × f(Probe) / f(Kalibrierung)`

`f(T) = 1,00130346 − 0,000134722124 T + 0,00000204052596 T² − 0,00000000232820948 T³`

Der Faktor ist eine kubische Näherung auf Basis der Wasserdichte. Der Rechner deckt 0–40 °C (32–104 °F) ab. Vier Nachkommastellen helfen bei weiteren Berechnungen. Sie erhöhen nicht die Genauigkeit des Instruments.

## Vor der Berechnung des Alkoholgehalts

Lassen Sie eine heiße Probe vor der Messung abkühlen. Messen Sie möglichst nahe an der Kalibriertemperatur und verwenden Sie, falls vorhanden, die Tabelle des Herstellers. Entfernen Sie Luftblasen an der Spindel. Eine Temperaturkorrektur behebt weder eine klemmende noch eine falsch kalibrierte Spindel.

Korrigieren Sie Anfangs- und Enddichte getrennt und kopieren Sie die Werte in den [Alkoholrechner](/de/tools/abv-calculator/). Bereits korrigierte Messwerte müssen nicht erneut korrigiert werden. Diese Berechnung gilt für eine schwimmende Bierspindel mit SG-Skala. Ein Refraktometer schätzt den Zuckergehalt anhand des Brechungsindex. Ein Alkoholmeter ist für Ethanol-Wasser-Gemische kalibriert. Keine dieser Ablesungen ist ein SG-Wert, daher ist jeweils eine andere Methode nötig.
