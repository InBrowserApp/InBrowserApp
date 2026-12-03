## Erstelle ein Fehlerbalkendiagramm aus Messdaten

Füge eine Tabelle aus einem Tabellenkalkulationsprogramm ein oder öffne eine CSV- oder TSV-Datei, um Messwerte mit Fehlerbalken darzustellen. Aus wiederholten Messungen berechnet das Tool die Mittelwerte der Gruppen und ihre Streuung. Du kannst auch bereits berechnete Werte und die zugehörigen Fehlerabstände eingeben. Jeder Punkt zeigt den gemessenen oder berechneten Wert. Die Linie mit Querstrichen an den Enden zeigt das Fehlerintervall.

## Bereite deine Daten vor

### Wiederholte Messungen

Wähle **Wiederholte Messungen** und verwende zwei Spalten. In der ersten steht der Gruppenname oder ein numerischer X-Wert, in der zweiten ein einzelner Messwert. Für drei Messungen in Gruppe A kannst du zum Beispiel die Kopfzeile `Group,Measurement` eingeben und darunter jeweils eine Zeile für `A,8`, `A,10` und `A,12`. Die Messwerte ergeben einen Mittelwert von 10 und eine Stichprobenstandardabweichung von 2.

### Werte mit berechneten Fehlern

Wähle **Werte mit Fehlerangaben**, wenn du den Wert des Punkts und die Länge der Fehlerbalken bereits kennst. Eine Zeile wie `A,10,2` ergibt einen Punkt bei 10 und einen Fehlerbalken von 8 bis 12. Mit vier Spalten ergibt `A,10,1,3` einen Balken von 9 bis 13. Gib die Fehlerabstände vom Punkt in derselben Einheit wie den Messwert an. Mit **Erste Zeile enthält Spaltennamen** legst du fest, ob das Tool die erste Zeile als Überschrift behandelt.

## Lege fest, was die Fehlerbalken zeigen

Bei wiederholten Messungen beschreibt die **Stichprobenstandardabweichung (SD)**, wie stark die Einzelmessungen um ihren Mittelwert streuen. Der **Standardfehler des Mittelwerts (SEM)** schätzt bei unabhängigen Messungen die Präzision des Mittelwerts. Für den SEM teilt das Tool die Stichprobenstandardabweichung durch die Quadratwurzel der Anzahl der Messungen. Bei nur einem Messwert in einer Gruppe erscheint der Punkt ohne Fehlerbalken.

Wenn du Fehlerabstände direkt eingibst, gib unter **Beschriftung der Fehlerbalken** an, wofür die Abstände stehen, etwa für die SD oder ein 95-prozentiges Konfidenzintervall. Nenne im zugehörigen Bericht auch die Definition der Fehlerbalken und die Stichprobengröße, damit Leserinnen und Leser die Intervalle einordnen können.

## Beschrifte, skaliere und exportiere das Diagramm

Verwende **Kategorien** für Gruppen wie Kontrollen oder Behandlungen. Wähle **Numerische Werte**, um Zeitpunkte, Dosierungen oder andere Zahlen gemäß ihren tatsächlichen Abständen auf der X-Achse zu platzieren. Lege vor dem Export die Beschriftungen und Einheiten fest. Gib für die X-Achse beispielsweise „Zeit“ und „min“ ein, damit die Beschriftung „Zeit (min)“ erscheint.

Wähle **PNG herunterladen**, um das Diagramm in einen Bericht oder eine Präsentation einzufügen. Mit **SVG herunterladen** bleiben Punkte, Achsen und Text bearbeitbar. Import, Berechnungen und Export erfolgen im Browser.
