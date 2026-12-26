## Wie prüft man, ob zwei Merkmale zusammenhängen?

Verwenden Sie eine Zeile pro Gruppe und eine Spalte pro möglicher Antwort. Geben Sie Häufigkeiten unabhängiger Beobachtungen ein. Jede Person oder jedes Objekt darf nur in einer Zelle vorkommen. Lassen Sie Prozentwerte, Überschriften und Summen weg. Sie können Zellen direkt aus einer Tabellenkalkulation einfügen.

Angenommen, zwei Geschäfte befragen jeweils 60 verschiedene Kunden nach ihrer bevorzugten Lieferoption. Die Spalten stehen in dieser Reihenfolge für Abholung, Standardlieferung und Expresslieferung.

```text
30  20  10
10  20  30
```

## Wie berechnet man erwartete Häufigkeiten und χ²?

Sind Geschäft und Präferenz unabhängig, entspricht jede erwartete Häufigkeit der Zeilensumme mal Spaltensumme geteilt durch den Stichprobenumfang. Hier beträgt sie für jede Zelle 60 × 40 ÷ 120 = **20**. Die erwartete Tabelle folgt der Reihenfolge Ihrer Eingabe.

Teilen Sie für jede Zelle das Quadrat der Differenz zwischen beobachteter und erwarteter Häufigkeit durch die erwartete Häufigkeit. Die erste Zelle trägt (30 − 20)² ÷ 20 = 5 bei. Die Summe aller sechs Beiträge ergibt **χ² = 20**. Die Freiheitsgrade sind (Zeilen − 1) × (Spalten − 1), also **2**.

## Was bedeutet der p-Wert?

Unter der Annahme der Unabhängigkeit beträgt die ungefähre Wahrscheinlichkeit einer mindestens so großen Teststatistik **0,0000454**. Dies ist ein Hinweis auf einen Zusammenhang, belegt aber keine Ursache. Cramérs V beschreibt die Stärke des Zusammenhangs auf einer Skala von 0 bis 1. In diesem Beispiel beträgt es etwa **0,408**.

Der Rechner verwendet den Pearson-Test ohne Yates-Stetigkeitskorrektur. Daher können Ergebnisse für eine 2 × 2-Tabelle von Software abweichen, die diese Korrektur anwendet. Kleine erwartete Häufigkeiten verschlechtern die Näherung. Ziehen Sie bei einer schwach besetzten 2 × 2-Tabelle den exakten Fisher-Test in Betracht. Um stattdessen die Mittelwerte zweier Gruppen zu vergleichen, verwenden Sie den [t-Test für zwei Stichproben](../two-sample-t-test-calculator/).
