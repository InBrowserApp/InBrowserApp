## Wie viel Sicherheitsbestand brauchst du?

Sicherheitsbestand ist ein zusätzlicher Vorrat für einen Artikel, falls der Bedarf steigt oder die Lieferung länger dauert. Verwende durchgehend dieselben Einheiten und dieselbe Zeitbasis für Bedarf und Lieferzeit, etwa Kalendertage. Berücksichtige auch Tage ohne Bedarf. Verkäufe während eines Fehlbestands können den tatsächlichen Bedarf unterschätzen.

## Maximum und Durchschnitt

Ziehe den erwarteten Bedarf während der Lieferzeit von der Menge ab, die bei maximalem Tagesbedarf während der längsten Lieferzeit nötig wäre.

`Sicherheitsbestand = maximaler Tagesbedarf × maximale Lieferzeit − durchschnittlicher Tagesbedarf × durchschnittliche Lieferzeit`

Beispiel: Ein Geschäft verkauft durchschnittlich 40 und maximal 60 Einheiten pro Tag. Lieferungen dauern durchschnittlich 9 und höchstens 12 Tage. Die Reserve beträgt `60 × 12 − 40 × 9 = 360` Einheiten. Mit 360 Einheiten erwartetem Bedarf ergibt sich ein Meldebestand von 720. Diese Methode kann den Puffer überschätzen, wenn die Spitzen selten zusammentreffen. Sie garantiert keinen Servicegrad.

## Sicherheitsbestand nach Servicegrad

Ein Zyklus-Servicegrad von 95 % zielt auf etwa 95 von 100 Bestellzyklen ohne Fehlbestand. Der Lieferbereitschaftsgrad misst dagegen den Anteil der sofort gelieferten Einheiten. Der Rechner verwendet eine einseitige Normalapproximation.

`Sicherheitsbestand = z × √(L × σD² + D² × σL²)`

`D` ist der durchschnittliche Tagesbedarf und `L` die durchschnittliche Lieferzeit in Tagen. Berechne mit dem [Standardabweichungsrechner](../standard-deviation-percentile-calculator/) aus dem Tagesbedarf `σD` und aus den Lieferzeiten `σL`. Bei fester Lieferzeit von 9 Tagen, Standardabweichung des Tagesbedarfs von 8 und einem Ziel von 95 % beträgt die Reserve etwa `1.645 × 8 × √9`, aufgerundet 40 Einheiten.

Das Modell setzt unabhängigen Tagesbedarf mit stabilen Mittelwerten und eine vom Bedarf unabhängige Lieferzeit voraus. Prüfe das Ergebnis anhand tatsächlicher Fehlbestände, besonders bei saisonalen oder selten verkauften Artikeln. Vergleiche bei kontinuierlicher Überwachung deine Bestandsposition mit dem [Meldebestand](../reorder-point-calculator/). Für die Bestellmenge nutze den [EOQ-Rechner](../eoq-calculator/).
