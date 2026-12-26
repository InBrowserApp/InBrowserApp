## Wie erzeugt man 250 Ω mit Normwiderständen?

Angenommen, eine Schaltung benötigt 250 Ω und du hast ein E24-Sortiment. Gib `250` ein, wähle Ω und E24. Der nächste Einzelwiderstand ist **240 Ω**, also 4 % unter dem Zielwert. Mit zwei Normwerten sind in beiden Schaltungen 250 Ω möglich.

- **Reihe** — Verbinde 120 Ω und 130 Ω hintereinander. Ihre Widerstände addieren sich zu 250 Ω.
- **Parallel** — Verbinde 300 Ω und 1,5 kΩ zwischen denselben beiden Punkten. Multipliziere die Widerstände und teile durch ihre Summe: `300 × 1500 ÷ (300 + 1500) = 250` Ω.

Der Rechner ermittelt für jede Schaltung die kleinste absolute Abweichung. Zwei gleiche Bauteile sind erlaubt. Bei mehreren gleich guten Paaren bevorzugt er das Paar mit dem geringeren Unterschied zwischen den Einzelwerten. Ströme und Spannungsabfälle kannst du im [Gleichstrom-Schaltungslabor](/de/tools/dc-circuit-lab/) prüfen.

## Welche Widerstandsreihe soll ich wählen?

Wähle die Reihe passend zu deinen Bauteilen. E6, E12, E24 und E96 enthalten 6, 12, 24 beziehungsweise 96 Vorzugswerte pro Zehnerpotenz. E12 enthält zum Beispiel 4,7 Ω, 47 Ω und 470 Ω. Die Suche verwendet Norm-Nennwerte von 1 Ω bis 10 MΩ. Zur Identifikation eines Bauteils helfen der [Farbcode](/de/tools/resistor-color-code-calculator/) und die [SMD-Kennzeichnung](/de/tools/smd-resistor-code-calculator/).

## Was bedeutet die prozentuale Abweichung?

Ziehe den Zielwert vom Ersatzwiderstand ab, teile durch den Zielwert und multipliziere mit 100. Ein negatives Ergebnis liegt unter, ein positives über dem Zielwert.

Bei 0 % stimmen die angegebenen Nennwerte exakt überein. Der tatsächliche Widerstand hängt von Fertigungstoleranz und Temperatur ab. Prüfe vor der Auswahl die erforderliche Toleranz und die Verlustleistung jedes Widerstands.
