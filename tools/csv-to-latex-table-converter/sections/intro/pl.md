## Jak utworzyć tabelę LaTeX z CSV lub komórek Excela?

Wklej CSV lub komórki z Excela albo Arkuszy Google lub otwórz plik CSV lub TSV w kodowaniu UTF-8. Konwerter wykrywa przecinki, tabulatory, średniki i pionowe kreski. Jeśli liczba kolumn się nie zgadza, wybierz separator ręcznie. W przypadku całego skoroszytu najpierw [wyeksportuj arkusz do CSV](../spreadsheet-data-export/).

Wyrównanie dotyczy wszystkich kolumn. Po włączeniu nagłówków pierwszy wiersz będzie pogrubiony i pojawi się pod nim linia. Wklej kod do treści dokumentu lub zapisz jako `table.tex` i wczytaj poleceniem `\input{table.tex}`. Plik zawiera tylko fragment `tabular`. Aby dodać podpis lub numer, umieść go w środowisku `table`.

## Co dzieje się ze znakami specjalnymi?

Wiersz danych `"Research & development",25%` przyjmuje postać `Research \& development & 25\% \\`. Pierwszy znak & jest drukowany, drugi rozdziela kolumny. Cudzysłowy otaczające pola są usuwane podczas odczytu. Wartości takie jak `0012` zachowują zera wiodące.

Znaki dolara, podkreślenia i ukośniki odwrotne są traktowane jak tekst. Podziały wierszy w cudzysłowach zmieniają się w spacje. Wzory dodaj po konwersji. Przy wielu językach użyj np. XeLaTeX z fontami obsługującymi potrzebne znaki.

## Linie standardowe czy booktabs?

Domyślne polecenie `\hline` nie wymaga dodatkowych pakietów. Aby uzyskać większe odstępy i różne grubości linii jak w publikacjach naukowych, włącz **booktabs** i dodaj `\usepackage{booktabs}` przed `\begin{document}`. Kod używa `\toprule` u góry, `\midrule` pod nagłówkami i `\bottomrule` na dole.

Długi tekst nie zawija się automatycznie, a tabela nie dzieli się między strony. Usuń zbędne kolumny w [edytorze CSV](../csv-editor/) i sprawdź wynik w dokumencie lub w [podglądzie LaTeX](../latex-previewer/).
