## Wie lange lädt ein Kondensator?

Gib Widerstand und Kapazität ein und wähle Laden oder Entladen. Stelle die vergangene Zeit ein, um die Kondensatorspannung zu diesem Zeitpunkt zu prüfen. Gib eine Zielspannung ein, um die Zeit bis zum Überschreiten dieser Schwelle zu finden. Die beiden Ergebnisse sind unabhängig.

Die RC-Zeitkonstante ist `τ = R × C`. Mit Ohm und Farad erhältst du Sekunden. Bei **10 kΩ und 100 µF** beträgt sie **1 s**. Verdoppelt man eine der Größen, verdoppelt sich die Zeit bis zum gleichen Anteil der Spannungsänderung.

- **Laden** von null zu einer konstanten Versorgung folgt `V(t) = Vs × (1 − exp(−t/τ))`. Bei 5 V erreicht der Kondensator nach 1 s etwa 3,161 V und überschreitet 3,3 V nach etwa 1,079 s.
- **Entladen** über den Widerstand folgt `V(t) = V₀ × exp(−t/τ)`. Bei 5 V Anfangsspannung bleiben nach 1 s etwa 1,839 V. In beiden Richtungen dauert die Hälfte der Änderung hier etwa 0,693 s.

## Warum fünf Zeitkonstanten?

Nach einer Zeitkonstante sind etwa 63,2 % der Spannungsänderung erreicht, nach fünf etwa 99,33 %. Die ideale Kurve nähert sich der Endspannung asymptotisch; wähle daher eine Zielspannung strikt zwischen null und voller Spannung.

Für eine RC-Verzögerung verwende die Eingangsschaltschwelle aus dem Datenblatt. Das Modell nimmt konstante Widerstands- und Kapazitätswerte ohne Leckstrom oder zusätzliche Last an. Toleranzen und Belastung können die Verzögerung ändern. Für Grenzfrequenz und Phase siehe das [RC- und RLC-Bode-Diagramm](../rc-rlc-bode-plot/).
