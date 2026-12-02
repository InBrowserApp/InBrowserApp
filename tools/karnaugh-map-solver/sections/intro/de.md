## Eine Wahrheitstabelle und ein Karnaugh-Diagramm erstellen

Wählen Sie zwei, drei oder vier Variablen. Klicken Sie auf einen Ausgabewert in der Wahrheitstabelle oder im Karnaugh-Diagramm, um zwischen `0`, `1` und `X` zu wechseln. Beide Ansichten bleiben synchron. Die kleinen Zahlen im Diagramm geben den Zeilenindex der Wahrheitstabelle an. Beispielsweise entspricht Zelle `5` bei vier Variablen der Belegung `A B C D = 0 1 0 1`.

Wählen Sie **SOP** oder **POS**, um einen minimalen booleschen Ausdruck zu erhalten. Wählen Sie eine Gruppe, um deren Zellen hervorzuheben. Mit **Ausdruck kopieren** übernehmen Sie das Ergebnis. **Leeren** setzt die aktuelle Tabelle auf `0` zurück. Beim Wechsel der Variablenzahl bleibt die jeweilige Tabelle erhalten. Mit **Rückgängig** stellen Sie die vorige Tabelle wieder her, nachdem Sie einen Wert geändert, die Tabelle geleert oder ein Beispiel geladen haben.

## Eine Gruppe über den Diagrammrand hinweg bilden

Im Startbeispiel mit vier Variablen enthalten die Zellen `0, 2, 5, 7, 8, 10, 13, 15` den Wert `1`. Die Zeilen und Spalten sind in der Gray-Code-Reihenfolge `00, 01, 11, 10` beschriftet. Benachbarte Zellen unterscheiden sich dadurch in genau einem Eingabebit. Linker und rechter Rand grenzen aneinander, ebenso der obere und der untere Rand.

In den vier Ecken gilt `B = 0` und `D = 0`. Daraus ergibt sich der Term `B'D'`. In den Zellen `5, 7, 13, 15` gilt `B = 1` und `D = 1`, was den Term `BD` ergibt. Zusammen erhält man `B'D' + BD`. Der Ausdruck ist wahr, wenn `B` und `D` denselben Wert haben.

## Was bedeuten SOP, POS und Don't-Care-Zellen?

Die **Summe von Produkten (SOP)** gruppiert Zellen mit `1`. Jede Gruppe ergibt einen UND-Term. Die Terme werden durch ODER verknüpft. Das **Produkt von Summen (POS)** gruppiert Zellen mit `0`. Jede Gruppe ergibt einen ODER-Term. Die Terme werden durch UND verknüpft. Ein Apostroph kennzeichnet die Negation. `B'` bedeutet also NICHT B.

Setzen Sie die Ausgabe auf `X`, wenn bei dieser Eingabekombination beide Ausgabewerte zulässig sind. Eine Gruppe kann solche Zellen einbeziehen, wenn dadurch weniger Terme oder weniger Variablenvorkommen nötig sind. Der Rechner minimiert zuerst die Anzahl der Terme und dann die Anzahl der Variablenvorkommen. Verschiedene Ausdrücke können dasselbe Minimum erreichen.
