## Jak utworzyć wykres Pareto

Wklej dwie kolumny z arkusza bez nagłówków lub wpisz w każdym wierszu kategorię i wartość, np. `Zły rozmiar: 45`. Używaj tej samej jednostki i wcześniej zsumuj wartości powtarzających się kategorii. Każdy wiersz tworzy osobny słupek. Przy równych wartościach kolejność pozostaje bez zmian.

Słupki są uporządkowane malejąco. Linia pokazuje **skumulowany udział procentowy** na prawej osi. Aby wyznaczyć każdy punkt, podziel sumę wartości od pierwszego do bieżącego słupka włącznie przez sumę wszystkich wartości. Pobierz PNG do prezentacji lub SVG, aby skalować wykres w raporcie.

## Które przyczyny odpowiadają za 80% zwrotów?

Na 100 zwrotów 45 wynika ze złego rozmiaru, 35 z uszkodzeń, 10 z innych przyczyn i 10 z opóźnionej dostawy. Kolejne sumy to 45, 80, 90 i 100. Linia po raz pierwszy osiąga 80% przy drugim słupku. Warto więc najpierw sprawdzić tabelę rozmiarów i sposób pakowania.

Linia 80% ma charakter orientacyjny. W tym przykładzie połowa kategorii odpowiada za 80% zwrotów. Zasada 80/20 nie gwarantuje, że wystarczy jedna piąta kategorii. Jeśli koszty poszczególnych zdarzeń znacznie się różnią, porównaj łączne koszty w każdej kategorii zamiast liczby przypadków.

Aby zachować pierwotną kolejność kategorii, skorzystaj z [generatora wykresów słupkowych](../bar-chart-maker/). Do grupowania pomiarów w przedziały liczbowe służy [generator histogramów](../histogram-maker/).
