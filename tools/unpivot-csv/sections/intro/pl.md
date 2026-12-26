## Zmień tabelę z układu szerokiego na długi

Miesięczne raporty sprzedaży często umieszczają każdy miesiąc w osobnej kolumnie. Wiele wykresów, baz danych i narzędzi analitycznych wymaga jednej kolumny daty i jednej kolumny wartości. **Anulowanie przestawienia kolumn** powtarza identyfikatory dla każdego pomiaru. Zachowuje osobne rekordy bez ich sumowania.

Wklej zakres z programu Excel lub Arkuszy Google albo otwórz plik CSV lub TSV w kodowaniu UTF-8. Użyj wiersza nagłówków z unikalną nazwą każdej kolumny. Zaznacz kolumny do zachowania, np. produkt i sklep. W razie potrzeby zmień nazwy dwóch nowych kolumn. Podgląd zachowuje pierwotną kolejność wierszy, a następnie kolumn.

## Przykład z dwoma miesiącami

Dla nagłówków `Produkt,Styczeń,Luty` i wiersza `Herbata,12,9` zachowaj Produkt i nazwij nowe kolumny Miesiąc i Sprzedaż. Wynikowe wiersze to `Herbata,Styczeń,12` i `Herbata,Luty,9`. Dziesięć produktów i dwanaście kolumn miesięcy daje **120 wierszy**, gdy uwzględnione są puste wartości.

Pozostaw opcję **Pomiń puste wartości** wyłączoną, aby zachować brakujące pomiary. Jej włączenie usuwa puste komórki, ale zachowuje zero. Identyfikatory z zerami na początku zaimportuj z pobranego pliku CSV jako tekst w arkuszu. Podczas eksportu narzędzie dodaje apostrof przed potencjalnymi formułami.

## Kiedy zamiast tego transponować lub utworzyć tabelę przestawną?

Użyj [narzędzia do transponowania CSV](../csv-transposer/), aby zamienić całe osie wierszy i kolumn. Użyj [generatora tabel przestawnych](../pivot-table-generator/), aby podsumować długie rekordy według grup. W przypadku skoroszytu Excel najpierw skopiuj zakres lub [wyeksportuj arkusz do CSV](../spreadsheet-data-export/).
