## Jak zamienić wiersze z kolumnami w pliku CSV lub arkuszu kalkulacyjnym?

Po otwarciu pliku CSV lub TSV transpozycja rozpoczyna się automatycznie. Możesz też wkleić komórki skopiowane z Excela lub Arkuszy Google i wybrać **Transponuj tabelę**. Pierwszy wiersz stanie się pierwszą kolumną, a lista z jednej kolumny zajmie jeden wiersz. Kolejność wartości się nie zmieni. Oryginalny plik pozostanie na Twoim urządzeniu.

Przykładowy raport sprzedaży ma trzy wiersze i cztery kolumny.

```csv
Produkt,Styczeń,Luty,Marzec
Herbata,18,21,16
Kawa,24,19,25
```

Po transpozycji każdy miesiąc zajmuje osobny wiersz. Tabela ma teraz cztery wiersze i trzy kolumny.

```csv
Produkt,Herbata,Kawa
Styczeń,18,24
Luty,21,19
Marzec,16,25
```

## Co dzieje się z nagłówkami, cudzysłowami i brakującymi komórkami?

Do kolumny trafiają wszystkie komórki danego wiersza, w tym nagłówki i powtarzające się wartości. W komórkach pozostają separatory ujęte w cudzysłowy, podwojone znaki cudzysłowu i podziały wiersza. Narzędzie dopisuje puste komórki z prawej strony krótszych wierszy, aż zrównają się długością z najdłuższym. Po uzupełnieniu tabela może mieć najwyżej milion komórek.

Jeśli liczba kolumn w podglądzie się nie zgadza, wybierz separator ręcznie. Do wyboru są przecinek, tabulator, średnik i kreska pionowa. Dla zakresu skopiowanego z arkusza wybierz **Tabulator**. Pliki mogą mieć kodowanie UTF-8 lub UTF-16 ze znacznikiem kolejności bajtów. Aby najpierw odfiltrować wiersze lub zmienić kolejność poszczególnych kolumn, otwórz [Edytor CSV](/pl/tools/csv-editor/).

## Kopiowanie tabeli i pobieranie pliku

Polecenie **Kopiuj tabelę** rozdziela komórki tabulatorami, dzięki czemu można je wkleić do arkusza. Przed identyfikatorami takimi jak `00123` oraz wartościami zaczynającymi się od `=`, `+`, `-` lub `@` dodaje apostrof, aby arkusz potraktował je jako tekst.

Pobierz plik z separatorami, aby zachować pierwotne wartości pól, w tym zera na początku. Przy otwieraniu pliku arkusz może odczytać niektóre wartości jako daty, liczby lub formuły. Dane z niezaufanych źródeł importuj jako tekst. Aby utworzyć skoroszyt programu Excel, otwórz pobrany plik w narzędziu [Konwerter CSV / TSV na XLSX](/pl/tools/csv-to-xlsx-converter/).
