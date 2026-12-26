## Was sagt das Dampfdruckdefizit aus?

Das VPD gibt an, wie viel zum Sättigungsdampfdruck der Luft fehlt. Bei gleicher relativer Luftfeuchte steigt das Defizit mit der Temperatur, solange die Luft noch nicht gesättigt ist. Deshalb kann eine Pflanze auf einer warmen Fensterbank schneller Wasser verlieren als in einem kühlen Zimmer.

## Wie unterscheidet sich das VPD am Blatt von dem der Luft?

Miss Lufttemperatur und relative Luftfeuchte direkt bei der Pflanze. Bei **25 °C und 60 %** relativer Luftfeuchte beträgt der tatsächliche Dampfdruck etwa **1,90 kPa** und das VPD der Luft **1,27 kPa**. Zeigt ein Infrarotthermometer am Blatt **23 °C** an, beträgt das VPD am Blatt nur **0,91 kPa**. Ohne Messwert kannst du das Feld leer lassen.

Ein negatives VPD am Blatt bedeutet, dass die Blatttemperatur unter dem [Taupunkt](/de/tools/dew-point-calculator/) liegt. Auf dem Blatt kann sich Tau bilden. Der Rechner behält das Minuszeichen bei. Aus dem VPD allein lässt sich kein Gießzeitpunkt ableiten.

## Wie wird das VPD berechnet?

Für die Temperatur T in °C ergibt die [FAO-Formel](https://www.fao.org/4/x0490e/x0490e07.htm) den Sättigungsdampfdruck über flüssigem Wasser in kPa mit **es(T) = 0,6108 × exp(17,27 × T / (T + 237,3))**. Fahrenheitwerte werden zuerst in Celsius umgerechnet.

- Tatsächlicher Dampfdruck = es(Lufttemperatur) × relative Luftfeuchte in Prozent / 100
- VPD der Luft = es(Lufttemperatur) − tatsächlicher Dampfdruck
- VPD am Blatt = es(Blatttemperatur) − tatsächlicher Dampfdruck

Die Schätzung setzt gesättigte Luft im Blattinneren voraus. In beide Berechnungen geht derselbe Dampfdruck der Umgebungsluft ein.
