## Wie viel Lärmexposition ergibt 100 %?

Vier Stunden bei **85 dBA** tragen **50 %** zur empfohlenen Tagesdosis bei. Eine Stunde bei **91 dBA** ergibt weitere **50 %**. Zusammen erreichen diese fünf Stunden **100 %**, entsprechend **85 dBA über acht Stunden** nach der 3-dB-Regel des NIOSH.

Geben Sie für jede aufeinanderfolgende Tätigkeit den repräsentativen A-bewerteten Schallpegel und die Dauer ein. Geben Sie für 90 Minuten 1 Stunde und 30 Minuten ein. Lassen Sie ein nicht benötigtes Zeitfeld leer. Sie können bis zu 20 Zeiträume mit insgesamt höchstens 24 Stunden hinzufügen. Wenn Maschinen gleichzeitig laufen, verwenden Sie für diesen Zeitraum den Gesamtpegel am Arbeitsplatz der Person. Der [Dezibelrechner](../decibel-calculator/) kann unabhängige gleichzeitige Quellen zusammenrechnen.

## Wie wird die tägliche Lärmdosis berechnet?

Der [empfohlene Expositionsgrenzwert des NIOSH](https://www.cdc.gov/niosh/noise/about/index.html) beträgt 85 dBA über acht Stunden. Jede Erhöhung um 3 dB halbiert die Zeit, die zur gleichen Dosis führt. So ergeben zwei Stunden bei 88 dBA dieselbe Dosis wie vier Stunden bei 85 dBA.

Für einen Pegel L in dBA beträgt die Referenzzeit in Stunden `T = 8 × 2^((85 − L) / 3)`. Teilen Sie jede Dauer in Stunden durch die jeweilige Referenzzeit und addieren Sie die Brüche zu D. Die Tagesdosis beträgt `100 × D` Prozent. Der zeitgewichtete 8-Stunden-Mittelwert in dBA beträgt `85 + 3 × log₂(D)`. Nur angezeigte Ergebnisse werden gerundet.

## Welche Messwerte sollte ich verwenden?

Verwenden Sie kalibrierte Messungen an der Ohrposition. Die [Dosimetereinstellungen des NIOSH](https://www.cdc.gov/niosh/noise/prevent/understand.html) sehen eine Schwelle von 80 dBA vor. Lassen Sie gleichmäßige Zeiträume unter 80 dBA weg. Verwenden Sie bei schwankendem Lärm, insbesondere um diese Schwelle herum, ein persönliches Dosimeter. Eine einzelne Momentaufnahme kann laute Abschnitte übersehen.

Diese Schätzung umfasst nur die eingegebenen Zeiträume. Sie kann Impulslärm nicht beurteilen, den Sitz des Gehörschutzes nicht berücksichtigen und die Einhaltung von Arbeitsschutzvorschriften nicht bescheinigen. Eine Dosis unter 100 % garantiert keinen Schutz vor Hörverlust. Andere Normen können andere Schwellen oder Austauschraten verwenden.
