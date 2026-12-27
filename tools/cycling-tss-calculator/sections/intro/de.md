## So berechnen Sie den TSS beim Radfahren

Geben Sie Ihre funktionelle Schwellenleistung (FTP) zum Zeitpunkt der Fahrt und die normalisierte Leistung (NP) aus Fahrradcomputer oder Trainings-App ein. Verwenden Sie die Zeit, in der der Aktivitätstimer lief, ohne Pausen. Sie können 90 Minuten oder 1 Stunde und 30 Minuten eingeben. Leere Zeitfelder zählen als null.

Zum Import öffnen Sie eine FIT-Aktivität mit einer Radsport-Einheit. Der Rechner liest die gespeicherten Einheitsfelder `normalized_power` und `total_timer_time`. Die FTP geben Sie separat ein. Manche Geräte speichern Leistungsdaten ohne NP. Der Rechner berechnet diese nicht aus den Messwerten und ersetzt sie nicht durch die Durchschnittsleistung.

## Training Stress Score und Intensity Factor

Der Intensity Factor (IF) ist die normalisierte Leistung geteilt durch die FTP. Multiplizieren Sie die Fahrtdauer in Stunden mit dem Quadrat des IF und anschließend mit 100, um den leistungsbasierten Training Stress Score (TSS) zu erhalten.

Bei 90 Minuten mit 200 W NP und 250 W FTP beträgt der IF `200 ÷ 250 = 0,8`. Die Fahrt ergibt `1,5 × 0,8² × 100 = 96` TSS oder 64 Punkte pro Stunde. Eine Stunde bei FTP ergibt 100 TSS. Kurze, harte Belastungen können einen IF über 1 haben. Die Berechnung verwendet das ungerundete Verhältnis.

## Warum kann mein Wert von meiner Trainings-App abweichen?

Die normalisierte Leistung gewichtet harte Belastungen stärker als ein einfacher Durchschnitt. Bei hügeligen Fahrten oder Intervallen kann der Unterschied groß sein. Prüfen Sie die FTP am Fahrtag, den Umgang mit Pausen und ob die App die NP neu berechnet. Herzfrequenz- und Laufwerte verwenden andere Methoden. Zwei Fahrten mit gleichem TSS können sehr unterschiedliche Intensitätsverläufe haben.

Die [TrainingPeaks-Formel](https://www.trainingpeaks.com/learn/articles/estimating-training-stress-score-tss/) erklärt die Berechnung. Nutzen Sie den [Leistungszonenrechner](/de/tools/cycling-power-zone-calculator/), um aus der FTP Trainingsbereiche abzuleiten, oder [exportieren Sie FIT-Messwerte als CSV](/de/tools/fit-to-csv-converter/), um gespeicherte Wattwerte zu prüfen.
