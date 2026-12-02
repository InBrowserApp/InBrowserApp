## Den Dependenzbaum eines Satzes zeichnen

Beginne mit dem Beispiel oder gib einen Satz ein. Trenne alle Token durch Leerzeichen, auch die Satzzeichen. Wähle **Token übernehmen**, um mit der Annotation zu beginnen. Jede Zeile steht für ein Token. Ein Pfeil führt vom Kopf zu seinem abhängigen Token und trägt die Bezeichnung der Relation. Der Baum aktualisiert sich, wenn du die Zeilen bearbeitest.

## Kopf und Dependenzrelation auswählen

Im Beispiel `She reads books .` ist `reads` die Wurzel. Wähle `reads` als Kopf von `She` und gib für die Subjektrelation `nsubj` ein. Wähle `reads` als Kopf von `books` und gib für die Objektrelation `obj` ein. Für Satzzeichen verwendest du `punct`. Ein vollständiger Basisbaum hat genau eine Wurzel. Von jedem anderen Token aus führt eine Kette von Köpfen zu dieser Wurzel.

## Einen Dependenzbaum als CoNLL-U oder SVG weiterverwenden

Wähle **CoNLL-U importieren**, um einen annotierten Satz einzufügen. Der Editor aktualisiert in den Wortzeilen die Spalten `HEAD` und `DEPREL` und übernimmt die übrigen Felder und Kommentare in die heruntergeladene Datei. Wähle **CoNLL-U herunterladen**, um die fertige Annotation weiterzuverwenden, oder **SVG herunterladen**, um das Diagramm in ein Arbeitsblatt, eine Folie oder ein Dokument einzufügen. Die [Formatbeschreibung von Universal Dependencies](https://universaldependencies.org/format.html) erklärt die Bedeutung der zehn Spalten.
