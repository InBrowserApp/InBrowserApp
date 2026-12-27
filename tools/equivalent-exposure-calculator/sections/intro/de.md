## Verschlusszeit ändern ohne das Foto abzudunkeln

Beginne mit einer Aufnahme, die richtig aussieht. Bei f/8, 1/125 s und ISO 100 kann eine laufende Person verwischt erscheinen. Wähle ISO als gesuchten Wert, behalte f/8 und stelle 1/500 s ein. Die kürzere Belichtung lässt nur ein Viertel des Lichts hinein. ISO 400 stellt eine ähnliche Helligkeit wieder her, kann aber Rauschen sichtbarer machen.

Alternativ behältst du ISO 100 und öffnest die Blende auf f/4. Dadurch fällt pro Sekunde viermal so viel Licht ein und die Schärfentiefe sinkt. Der [Schärfentiefen-Simulator](../depth-of-field-simulator/) zeigt, wie viel vom Motiv scharf bleibt.

## So wird die gleichwertige Belichtung berechnet

Bei unveränderter Szene hält der Rechner `t × ISO / N²` konstant. Dabei ist `t` die Verschlusszeit in Sekunden und `N` die Blendenzahl. ISO ändert die Wiedergabe des aufgenommenen Lichts durch die Kamera. Es erhöht nicht das Licht am Sensor.

Der auf ISO 100 normierte Referenz-Lichtwert ist `EV₁₀₀ = log₂(N² / t) − log₂(ISO / 100)`. Eine Stufe verdoppelt oder halbiert die Helligkeit.

## Warum weicht die nächste Einstellung ab?

Kameraräder verwenden gerundete Beschriftungen wie f/5,6. Der Rechner verwendet die angezeigten Zahlen und wählt durch Vergleich der Blendenstufen die nächste übliche Einstellung. Ein positiver Unterschied bedeutet ein helleres, ein negativer ein dunkleres Foto. Kamera und Objektiv können einen kleineren Bereich bieten.

Halte Licht und Filter unverändert. Für eine Langzeitbelichtung mit neuem Neutraldichtefilter nutze den [ND-Filter-Rechner](../nd-filter-calculator/).
