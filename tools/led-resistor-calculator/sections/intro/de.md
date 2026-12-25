## Vorwiderstand für eine LED auswählen

Gib die Gleichspannung der Versorgung, die Durchlassspannung einer LED beim vorgesehenen Strom, den Strom in Milliampere und die Anzahl identischer LEDs in Reihe ein. Nutze das Datenblatt der LED. Die Durchlassspannung variiert mit Bauteil, Strom und Temperatur, auch bei gleicher Farbe.

Bei **5 V** Versorgung, einer **2 V** LED und **12 mA** Zielstrom fallen am Widerstand 3 V ab. Der berechnete Widerstand ist 250 Ω. Der erste E24-Wert mindestens dieser Größe ist **270 Ω**. Bei den angegebenen Spannungen ergeben sich etwa 11,11 mA und 33,33 mW Verlustleistung.

## Vorwiderstandsformel und E24-Werte

Ziehe die gesamte LED-Spannung von der Versorgung ab. Teile die Restspannung durch den Zielstrom in Ampere nach dem [Ohmschen Gesetz](/de/tools/ohms-law-calculator/). Mit Strom in Milliampere lautet die Formel in Ohm `R = 1000 × (Vs − N × Vf) / I`. Reicht die Versorgung nicht für alle LED-Spannungsabfälle und den Widerstand, verringere die Anzahl der LEDs in Reihe.

E24 umfasst 24 Vorzugswerte pro Dekade. Aufrunden hält den geschätzten Strom unter nominalen Bedingungen beim oder unter dem Zielwert. Prüfe die Farbringe mit dem [Widerstandsfarbcode-Rechner](/de/tools/resistor-color-code-calculator/).

## Welche Belastbarkeit brauche ich?

Die Widerstandsleistung in Watt ist `P = V² / R`, wobei V die Spannung am Widerstand ist. Prüfe maximale Versorgungsspannung, minimale LED-Durchlassspannung und minimalen Widerstand einschließlich Toleranz. Berücksichtige Wärme und die Derating-Kurve des Herstellers. Verwende den absoluten maximalen LED-Strom nicht als Zielwert.

Verwende für jeden parallelen Strang einen eigenen Widerstand. Der Rechner gilt für Niedervolt-Gleichstrom-Anzeigeschaltungen. Hochleistungs-LEDs benötigen in der Regel einen Konstantstromtreiber.
