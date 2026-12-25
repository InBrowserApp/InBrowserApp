## Spannungsteiler berechnen

Wählen Sie die gesuchte Größe. Geben Sie die Eingangsspannung und beide Widerstände oder die gewünschte Ausgangsspannung und einen Widerstand ein. R1 verbindet die Versorgung mit dem Ausgang, R2 den Ausgang mit Masse. Wählen Sie Ω, kΩ oder MΩ. Ohne Last fließt derselbe Strom durch beide Widerstände; die Ausgangsspannung liegt über R2.

`Vout = Vin × R2 / (R1 + R2)`

Bei 5 V und je 10 kΩ ergibt sich **2,5 V**. Für 2 V aus 5 V mit R1 = 15 kΩ wählen Sie R2: Das Ergebnis ist **10 kΩ**.

## Warum die Spannung unter Last sinkt

Ein Lastwiderstand RL zwischen Ausgang und Masse liegt parallel zu R2. Ersetzen Sie R2 durch `R2 × RL / (R2 + RL)`. Bei den beiden 10-kΩ-Widerständen reduziert eine Last von 10 kΩ den unteren Zweig auf 5 kΩ. Der Ausgang sinkt auf etwa **1,667 V**, der Eingangsstrom beträgt etwa 0,333 mA. Für R2 gilt der benötigte untere Zweig `R1 × Vout / (Vin − Vout)`. Er muss kleiner als RL sein, sonst erreicht kein endlicher positiver Wert von R2 das Ziel.

## Praktische Widerstände wählen

Das Modell setzt eine ideale Gleichspannungsquelle und feste Widerstände voraus. Nutzen Sie einen Teiler für Signale oder Referenzen; schwankender Laststrom kann die Spannung stark verändern. Prüfen Sie Toleranzen und Eingangsgrenzen. Nutzen Sie das [ohmsche Gesetz](/tools/ohms-law-calculator/) für die Verlustleistung oder das [DC Circuit Lab](/tools/dc-circuit-lab/) für einzelne Spannungsabfälle.
