## Wie viel Ausfallzeit erlaubt eine Verfügbarkeit von 99,9 %?

Ein Service Level Agreement (SLA) kann 99,9 % Verfügbarkeit zusichern. Bei durchgehendem Betrieb bleiben 0,1 % des Messzeitraums für Ausfälle. Das sind über 30 Tage **43 Minuten und 12 Sekunden**, über 31 Tage **44 Minuten und 38,4 Sekunden**. Verwende die im Vertrag festgelegte Tageszahl, bei einem Schaltjahr 366 Tage.

## Einen Vorfall mit dem Ziel vergleichen

Wähle eine Vorgabe oder gib einen Prozentwert und die Anzahl der Tage ein. Für die tatsächliche Verfügbarkeit addiere die Minuten, in denen der Dienst nicht verfügbar war. Zähle überlappende Vorfälle nur einmal. Beispielsweise ergeben 45 Minuten Ausfallzeit in 30 Tagen etwa 99,89583 % Verfügbarkeit und liegen **1 Minute und 48 Sekunden über** dem erlaubten Wert bei 99,9 %.

- Zulässige Ausfallzeit in Minuten = Tage × 1.440 × (1 − Zielwert in Prozent / 100).
- Tatsächliche Verfügbarkeit (%) = 100 × (1 − Ausfallzeit in Minuten / Gesamtminuten).

Addiere Ausfalldauern mit dem [Zeitrechner](../time-adder/). Teile Sekunden durch 60, um Minuten zu erhalten. Lass das Ausfallzeitfeld leer, um Ziele ohne Vorfall zu vergleichen.

## Was zählt als Ausfallzeit?

Die Rechnung setzt einen durchgehenden Betrieb rund um die Uhr voraus. Prüfe, wie dein Anbieter geplante Wartung, Teilausfälle und ausgeschlossene Zeiten behandelt. Bei einer Vereinbarung auf Basis erfolgreicher Anfragen werden stattdessen Anfragezahlen benötigt. Für Fristen während der Bürozeiten nutze den [Geschäftsstundenrechner](../business-hours-calculator/).
