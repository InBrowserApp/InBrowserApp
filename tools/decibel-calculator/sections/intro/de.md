## Dezibel addieren

Zwei unabhängige Ventilatoren, die an deinem Schreibtisch jeweils 60 dB erzeugen, ergeben zusammen etwa **63,01 dB**. Zehn solcher Ventilatoren ergeben 70 dB. Dezibel verwenden eine logarithmische Skala; eine Verdopplung der Schallenergie erhöht den Pegel um etwa 3 dB. Das bedeutet nicht, dass der Schall doppelt so laut erscheint.

Gib den Pegel jeder Quelle allein an derselben Hörposition ein und füge bei Bedarf Zeilen hinzu. Der Rechner wandelt jeden Pegel in ein lineares Verhältnis um, summiert diese und rechnet zurück in Dezibel.

`L = 10 log₁₀(Σ 10^(Lᵢ/10))`

Eine leisere Quelle kann wenig ausmachen. 70 dB und 60 dB ergeben zusammen etwa 70,41 dB, nur 0,41 dB über der lauteren Quelle.

## Hintergrundgeräusch abziehen

Miss den Gesamtpegel bei eingeschaltetem Gerät, schalte es aus und miss den Hintergrund, ohne das Messgerät zu bewegen. Bei 65 dB Gesamtpegel und 60 dB Hintergrund beträgt die Differenz 5 dB, das Gerät allein trägt aber etwa **63,35 dB** bei.

`L_source = 10 log₁₀(10^(L_total/10) − 10^(L_background/10))`

Der Gesamtpegel muss den Hintergrund übersteigen. Bei weniger als 3 dB Abstand ist die Schätzung empfindlich gegenüber Messfehlern. Versuche es erneut, wenn der Raum ruhiger ist.

## Welche Messwerte lassen sich kombinieren?

Verwende unabhängige, gleichzeitige Quellen mit gleichem Bezug, gleicher Frequenzbewertung und Mittelungszeit. Halte etwa alle Werte in dB(A) und interpretiere das Ergebnis in dB(A). Mische keine A- und C-bewerteten Werte.

Phasengekoppelte Signale können sich verstärken oder auslöschen. Für Expositionsberechnungen müssen Messungen aus aufeinanderfolgenden Zeiträumen zeitlich gemittelt werden. Für Raummessungen nutze den [Nachhallzeitrechner](/de/tools/reverberation-time-calculator/) und den [Raummodenrechner](/de/tools/room-mode-calculator/).
