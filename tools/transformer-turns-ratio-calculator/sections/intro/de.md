## Wie berechnet man das Übersetzungsverhältnis eines Trafos?

Beim idealen Transformator entspricht das Verhältnis der Windungszahlen dem Verhältnis der Wechselspannungen. Verwende die Effektivwerte der Spannungen an den beiden Wicklungen. Der Rechner nennt immer **zuerst die Primärseite, dann die Sekundärseite**.

**Np / Ns = Vp / Vs**

N steht für die Windungszahl, V für die Spannung. Die Indizes p und s bezeichnen die Primär- und die Sekundärwicklung. Bei **4:1** sinkt die Spannung auf ein Viertel, bei **1:4** steigt sie auf das Vierfache. Bei **1:1** bleibt die Spannung im Idealfall gleich.

## Sekundärspannung oder Windungszahl bestimmen

- Bei **200 Primärwindungen** und **50 Sekundärwindungen** beträgt das Verhältnis **4:1**. Aus **24 V** an der Primärwicklung ergeben sich sekundär 24 × 50 / 200 = **6 V**.
- Für **5 V** aus **24 V** bei **200 Primärwindungen** wären rechnerisch 200 × 5 / 24 ≈ **41,67 Sekundärwindungen** nötig. Mit **42 Windungen** ergeben sich 24 × 42 / 200 = **5,04 V**.

Wenn du nur das Verhältnis brauchst, lass das optionale Feld leer. Der Rechner rundet auf die nächste positive ganze Windungszahl. Bei genau einer halben Windung rundet er auf.

## Warum weicht die gemessene Spannung ab?

Wicklungswiderstand und Streureaktanz beeinflussen die Spannung unter Last. Aus dieser Rechnung lassen sich weder sichere Betriebsspannung und Nennstrom noch Kerngröße und Isolationsanforderungen ableiten. Für eine Gleichspannungsschaltung mit Widerständen nutze den [Spannungsteiler-Rechner](/de/tools/voltage-divider-calculator/).
