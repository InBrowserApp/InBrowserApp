## Eine Luftspule ausmessen

Verwende eine zylindrische Spule ohne Magnetkern mit einer Lage gleichmäßig verteilter Windungen. Miss den mittleren Durchmesser **D** zwischen den Drahtmitten auf gegenüberliegenden Seiten. Liegt ein Draht mit 1 mm Durchmesser einschließlich Isolierung eng auf einem Wickelkörper von 24,4 mm Durchmesser, ergibt sich ein mittlerer Durchmesser von **25,4 mm**. Die Wicklungslänge **ℓ** misst du entlang der Spulenachse ohne die Anschlussdrähte. Die gesamte Drahtlänge spielt für dieses Maß keine Rolle.

Wähle eine gemeinsame Längeneinheit für beide Maße. Für eine vorhandene Spule wählst du „Induktivität“ und zählst die vollständigen Windungen. Für den Entwurf wählst du „Windungszahl“ und gibst die gewünschte Induktivität in nH, µH oder mH ein.

## Wheeler-Formel für einlagige Spulen

Mit dem mittleren Radius `r = D / 2` und der Wicklungslänge `ℓ`, beide in Zoll, ergibt sich die Induktivität in Mikrohenry näherungsweise aus `L = r² × N² / (9r + 10ℓ)`. Der Rechner verwendet zur Umrechnung 25,4 mm pro Zoll.

Für eine Spule mit 1 Zoll Durchmesser, 1 Zoll Wicklungslänge und 20 Windungen gilt `L = 0.5² × 20² / (9 × 0.5 + 10 × 1)`. Das ergibt etwa **6,90 µH**. Bei gleichem Durchmesser und gleicher Länge vervierfacht sich der Schätzwert, wenn du die Windungszahl verdoppelst.

## Wie viele Windungen braucht man für 10 µH?

Löst du die Formel bei denselben Abmessungen nach N auf, erhältst du etwa **24,08 Windungen**. Bei fester Wicklungslänge ergeben 24 Windungen etwa 9,93 µH und 25 Windungen etwa 10,78 µH. Passe den Windungsabstand so an, dass die Wicklungslänge gleich bleibt. Passt der Draht nicht, ändere die Maße und rechne erneut. Der [AWG-Umrechner](/de/tools/awg-wire-size-converter/) liefert den Durchmesser des blanken Drahts. Plane zusätzlich Platz für die Isolierung ein.

## Wann sollte man die Induktivität nachmessen?

Die Näherung eignet sich am besten für Wicklungslängen über dem 0,4-Fachen des Durchmessers. Sehr wenige Windungen, große Abstände, Metall in der Nähe und parasitäre Kapazitäten können das Ergebnis beeinflussen. Für Ferritkerne, mehrlagige Wicklungen und Flachspiralen brauchst du andere Modelle. Miss zum Abstimmen die fertige Spule mit einem Messgerät und verwende den Messwert im [Rechner für die LC-Resonanzfrequenz](/de/tools/lc-resonant-frequency-calculator/).
