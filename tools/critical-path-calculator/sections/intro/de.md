## Wie finde ich den kritischen Pfad eines Projekts?

Gib pro Zeile einen Vorgang ein. Die Reihenfolge ist **Name, Dauer, Vorgänger**. Trenne die Felder durch Semikolon oder Tabulator. Bei `Umsetzung;3;Entwurf,Korrektur` dauert die Umsetzung drei Zeiteinheiten und beginnt frühestens, wenn Entwurf und Korrektur abgeschlossen sind. Kopiere Tabellenzeilen ohne Kopfzeile. Die Namen müssen exakt übereinstimmen, die Zeilenreihenfolge ist beliebig.

Nutze durchgehend dieselbe Einheit, etwa Stunden oder Arbeitstage. Meilensteine haben die Dauer 0. Alle Zeitpunkte zählen ab Projektstart. Ein zweitägiger Vorgang, der bei 0 beginnt, endet bei 2. Dann kann der Nachfolger starten. Die Rechnung setzt verfügbare Ressourcen voraus und berücksichtigt weder Kalenderpausen noch zusätzliche Wartezeiten.

Im Beispiel dauern Planung 2 Tage, Entwurf 4 und Umsetzung 3. Der Meilenstein Veröffentlichung braucht keine Zeit. Dieser Pfad dauert **9 Tage**. Texterstellung und Korrektur dauern zusammen 3 Tage und laufen parallel zum Entwurf. Die Summe aller Dauern wäre daher zu hoch.

## Was unterscheidet Gesamtpuffer und freien Puffer?

Der Gesamtpuffer gibt an, wie lange sich ein Vorgang verschieben kann, ohne das Projektende zu verzögern. Beim freien Puffer darf sich auch der früheste Anfang keines direkten Nachfolgers verschieben. Für alle Vorgänge ohne Nachfolger gilt das Projektende als spätester Endtermin.

Die Texterstellung endet bei 4, die Korrektur kann sofort beginnen. Die Texterstellung hat **1 Tag Gesamtpuffer**, aber keinen freien Puffer. Bei einem Tag Verzögerung beginnt die Korrektur bei 5 und die Umsetzung weiterhin bei 6. Texterstellung und Korrektur teilen sich diesen Tag. Wird er zweimal verbraucht, verspätet sich die Veröffentlichung.

## Wann gibt es bei der Methode des kritischen Pfades (CPM) mehrere kritische Pfade?

Die Vorwärtsrechnung nimmt das späteste der frühesten Enden aller Vorgänger als frühesten Anfang und addiert die Dauer. Die Rückwärtsrechnung nimmt den kleinsten der spätesten Anfangstermine aller Nachfolger als spätestes Ende und zieht die Dauer ab. Spätester minus frühester Anfang ergibt den Gesamtpuffer.

Ändere die Dauer der Korrektur von 1 auf 2 Tage. Beide Zweige enden nun bei 6 und das Projekt dauert weiterhin 9 Tage. Wechsle zwischen den beiden kritischen Pfaden. Verkürzt du nur einen Zweig, bleibt der andere gleich lang.
