## So berechnest du die Gesamtkapazität

Gib den auf jedem Kondensator angegebenen Wert ein und wähle die Einheit. Füge für jedes weitere Bauteil eine Zeile hinzu. Beide Ergebnisse werden gleichzeitig aktualisiert, sodass du die beiden Schaltungsarten für dieselben Bauteile vergleichen kannst. Ist ein Keramikkondensator mit `104` beschriftet, entschlüsselt der [Kondensatorcode-Rechner](../capacitor-code-calculator/) dies als 100 nF.

Zum Beispiel sind 100 nF und 0,1 µF gleich groß, denn 1 µF entspricht 1000 nF. In Reihe ergeben diese beiden Kondensatoren **50 nF**, parallel **200 nF**. Das hilft bei der Auswahl von Bauteilen für eine [RC-Zeitschaltung](../rc-time-constant-calculator/).

## Welche Formel gilt?

Verwende bei der Berechnung von Hand für alle Werte dieselbe Einheit.

- **In Reihe** bilden die Kondensatoren einen einzigen Pfad ohne Abzweigungen. Addiere die Kehrwerte und bilde den Kehrwert der Summe. Für zwei Kondensatoren gilt `C = C1 × C2 / (C1 + C2)`. Das Ergebnis ist kleiner als der kleinste Kondensator.
- **Parallel** liegt jeder Kondensator an denselben beiden Knoten. Die Kapazitäten werden direkt addiert, also `C = C1 + C2 + …`. Das Ergebnis ist größer als der größte Kondensator.

Ersetze bei einer gemischten Schaltung eine vollständig in Reihe oder parallel geschaltete Gruppe durch ihre Gesamtkapazität. Wiederhole dies für die übrigen Gruppen.

## Kann ich die Nennspannungen addieren?

Dieser Rechner verwendet ideale Kapazitäten. Er bestimmt keine sichere Betriebsspannung. In einer Parallelschaltung liegt an jedem Bauteil die volle angelegte Spannung an. In einer Reihenschaltung kann sich die Spannung wegen unterschiedlicher Kapazitäten und Leckströme ungleichmäßig verteilen. Prüfe vor dem Aufbau die Datenblätter der Bauteile.
